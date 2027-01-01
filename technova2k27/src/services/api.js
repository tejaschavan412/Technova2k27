/**
 * API Service
 * Interact with Firebase Firestore
 */
import { db } from './firebase';
import { collection, addDoc, query, where, getDocs, updateDoc, doc, getDoc } from 'firebase/firestore';
import { logAction } from './audit';
import { sanitizeInput } from './security';

const REGISTRATIONS_COLLECTION = 'registrations';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

/**
 * Backend API Calls
 */
export const sendRegistrationEmail = async (registrationData) => {
    try {
        const response = await fetch(`${BACKEND_URL}/api/send-registration-email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(registrationData)
        });
        return await response.json();
    } catch (error) {
        console.error("Backend Registration Email Error:", error);
        throw error;
    }
};

export const sendPaymentVerifiedEmail = async (verificationData) => {
    try {
        const response = await fetch(`${BACKEND_URL}/api/send-payment-verified-email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(verificationData)
        });
        return await response.json();
    } catch (error) {
        console.error("Backend Verification Email Error:", error);
        throw error;
    }
};

export const registerUser = async (userData) => {
    console.log("Registering user:", userData);

    // We'll let the backend handle the Firestore save AND the email for consistency
    // However, if we want to stick to the existing plan where frontend might also save:
    // Actually, the new backend 'handleRegistrationEmail' ALREADY saves to Firestore.
    // To avoid duplication, we'll proxy through the backend.
    // Construct Name from parts if 'name' is missing (Individual Registrations)
    let fullName = userData.name;
    if (!fullName && (userData.firstName || userData.lastName)) {
        fullName = `${userData.firstName || ''} ${userData.middleName || ''} ${userData.lastName || ''}`.replace(/\s+/g, ' ').trim();
    }

    try {
        const result = await sendRegistrationEmail({
            eventName: userData.event,
            college: userData.college,
            teamMembers: userData.teamMembers || [],
            emails: userData.type === 'team'
                ? userData.teamMembers.map(m => m.email)
                : [userData.email],
            transactionId: userData.transactionId,
            name: fullName,
            phone: userData.phone || userData.mobile,
            type: userData.type,
            amount: userData.amount
        });

        if (result.success) {
            logAction('REGISTRATION_SUCCESS', {
                userId: result.registrationId,
                category: userData.event
            });
            return { ...userData, id: result.registrationId };
        } else {
            const errorMsg = typeof result.error === 'object' ? JSON.stringify(result.error) : result.error;
            throw new Error(errorMsg || "Backend registration failed");
        }

    } catch (error) {
        console.error("Registration FAILED:", error);
        logAction('REGISTRATION_FAILED', { message: error.message });
        throw error;
    }
};
export const verifyPayment = async (userId, transactionId) => {
    if (!transactionId) throw new Error('Transaction ID is required.');

    const docRef = doc(db, REGISTRATIONS_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        throw new Error('Registration not found.');
    }

    await updateDoc(docRef, {
        paymentStatus: 'pending_verification',
        transactionId: sanitizeInput(transactionId)
    });

    logAction('PAYMENT_CONFIRMED', { userId, transactionId });

    return { success: true, referenceId: userId };
};
