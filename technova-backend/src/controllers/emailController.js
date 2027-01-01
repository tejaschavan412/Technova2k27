const { db } = require('../config/firebase');
const { sendEmail } = require('../utils/emailSender');
const { generateToken } = require('../utils/tokenGenerator');
const { getWhatsAppLink } = require('../utils/whatsappLinks');

// Registration Received Email Logic
const handleRegistrationEmail = async (req, res) => {
    const { eventName, college, teamMembers, emails, transactionId, name, phone, type, amount } = req.body;

    try {
        // 1. Save registration document to Firestore (if not already handled by frontend, but better here for atomicity)
        const registrationData = {
            name: (name && name.trim()) ? name : (teamMembers.length > 0 ? `${teamMembers[0].firstName} ${teamMembers[0].lastName}` : 'Unknown User'),
            college: college || 'Unknown',
            email: (emails && emails.length > 0) ? emails[0] : 'No Email',
            phone: phone || (teamMembers.length > 0 ? (teamMembers[0].mobile || teamMembers[0].phone) : ''),
            category: eventName,
            timestamp: new Date().toISOString(),
            paymentStatus: 'pending_verification',
            transactionId: transactionId || 'N/A',
            type: type || 'individual',
            amount: amount || 0,
            teamMembers: teamMembers || [],
            emails: emails || []
        };

        console.log("Attempting to save registration:", JSON.stringify(registrationData, null, 2));

        const docRef = await db.collection('registrations').add(registrationData);
        const registrationId = docRef.id;

        // Extract names for the email list
        const teamNames = teamMembers.map(m => typeof m === 'object' ? `${m.firstName} ${m.lastName}` : m).join(', ');

        const emailHtml = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; padding: 20px;">
                <h2 style="color: #3b82f6;">Registration Received!</h2>
                <p>Thank you for registering for <strong>${eventName}</strong> at Technova 2k27.</p>
                <hr>
                <p><strong>Registration ID:</strong> ${registrationId}</p>
                <p><strong>College:</strong> ${college}</p>
                <p><strong>Team Members:</strong> ${teamNames}</p>
                <p><strong>Transaction ID:</strong> ${transactionId}</p>
                <p style="background: #fef3c7; padding: 10px; border-left: 4px solid #f59e0b;">
                    <strong>Message:</strong> Your payment is currently under verification. You will receive a confirmation email once verified.
                </p>
                <p>Best regards,<br>Team Technova</p>
            </div>
        `;

        const emailText = `
            Registration Received - ${eventName}
            
            Registration ID: ${registrationId}
            Event Name: ${eventName}
            College: ${college}
            Team Members: ${teamNames}
            Transaction ID: ${transactionId}
            Message: Payment under verification.
        `;

        // 2. Send Email to ALL members
        await sendEmail({
            to: emails,
            subject: `Registration Received - ${eventName}`,
            html: emailHtml,
            text: emailText
        });

        res.status(200).json({ success: true, message: "Registration saved and emails sent", registrationId });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// Payment Verified Email Logic
const handlePaymentVerifiedEmail = async (req, res) => {
    const { eventName, teamMembers, emails, registrationId } = req.body;

    try {
        // 1. Get current status to prevent repeated verification
        const regRef = db.collection('registrations').doc(registrationId);
        const regDoc = await regRef.get();

        if (!regDoc.exists) {
            return res.status(404).json({ success: false, message: "Registration not found" });
        }

        const data = regDoc.data();
        if (data.paymentStatus === 'confirmed') {
            return res.status(400).json({ success: false, message: "Payment already verified" });
        }

        // 2. Generate Token
        const token = await generateToken(eventName);

        // 3. Update Firestore
        await regRef.update({
            paymentStatus: 'confirmed',
            token: token,
            verifiedAt: new Date().toISOString()
        });

        const teamNames = teamMembers.map(m => typeof m === 'object' ? `${m.firstName} ${m.lastName}` : m).join(', ');

        const emailHtml = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; padding: 20px;">
                <h2 style="color: #10b981;">Payment Verified!</h2>
                <div style="background: #ecfdf5; padding: 15px; text-align: center; border-radius: 8px;">
                    <span style="font-size: 1.2rem; font-weight: bold; color: #059669;">YOUR TOKEN: ${token}</span>
                </div>
                <p>Welcome to <strong>${eventName}</strong> at Technova 2k27!</p>
                <hr>
                <p><strong>Team Members:</strong> ${teamNames}</p>
                <h3>Event-day Instructions:</h3>
                <ul>
                    <li>Please bring your college ID card.</li>
                    <li>Show this token at the registration desk.</li>
                    <li>Be present at the venue 30 minutes before the event.</li>
                </ul>
                <div style="margin-top: 20px; padding: 10px; background: #eff6ff; border-radius: 4px;">
                    <strong>Join WhatsApp Group:</strong> <a href="${getWhatsAppLink(eventName)}">Click here to join</a>
                </div>
                <p>Best regards,<br>Team Technova</p>
            </div>
        `;

        const emailText = `
            Payment Verified - ${eventName} - Token: ${token}
            
            Your Token: ${token}
            Event Name: ${eventName}
            Team Members: ${teamNames}
            
            Instructions: Bring college ID, show token at desk, be 30 mins early.
            WhatsApp Group: ${getWhatsAppLink(eventName)}
        `;

        // 4. Send Email to ALL members
        await sendEmail({
            to: emails,
            subject: `Payment Verified - ${eventName} - Token: ${token}`,
            html: emailHtml,
            text: emailText
        });

        res.status(200).json({ success: true, token, message: "Verification emails sent" });

    } catch (error) {
        console.error("Verification error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { handleRegistrationEmail, handlePaymentVerifiedEmail };
