import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import FormInput from './FormInput';
import QRCard from './QRCard';
import { registerUser } from '../services/api';
import { eventDetails } from './commonData';

const RegistrationModal = ({ isOpen, onClose, event }) => {
    const [step, setStep] = useState(1);

    // Generic & Tech Recruitment State
    const [formData, setFormData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        mobile: '',
        email: '',
        college: '',
        transactionId: ''
    });

    // Tech Fusion Specific State
    const [teamSize, setTeamSize] = useState(1);
    const [teamData, setTeamData] = useState([
        { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' },
        { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' },
        { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' }, // Max 4
        { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' }
    ]);

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Placeholder UPI ID
    const upiId = "technova@upi";

    // Event Configuration
    const eventConfig = {
        'Tech Recruitment': { type: 'individual_split', min: 1, max: 1, price: 100 },
        'Tech Fusion': { type: 'team', min: 2, max: 4, price: 100 },
        'Graphinova': { type: 'individual_split', min: 1, max: 1, price: 100 },
        'Paper Innovations': { type: 'team', min: 1, max: 2, price: 100 },
        'Posternova': { type: 'team', min: 1, max: 2, price: 100 },
        'Quizomania': { type: 'team', min: 1, max: 2, price: 100 },
        'Cine Quest': { type: 'team', min: 1, max: 2, price: 100 },
    };

    const config = event ? (eventConfig[event.title] || { type: 'individual_split', min: 1, max: 1, price: 100 }) : { type: 'individual_split', min: 1, max: 1, price: 100 };
    const isTeamEvent = config.type === 'team';

    // Initialize team size when event changes
    useEffect(() => {
        if (isOpen && event && config.min) {
            setTeamSize(config.min);
            setStep(1); // Reset step on open
            setErrors({}); // Clear errors

            // Reset Form Data
            setFormData({
                firstName: '',
                middleName: '',
                lastName: '',
                mobile: '',
                email: '',
                college: '',
                transactionId: ''
            });

            // Reset Team Data
            setTeamData([
                { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' },
                { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' },
                { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' },
                { firstName: '', middleName: '', lastName: '', mobile: '', email: '', college: '' }
            ]);
        }
    }, [isOpen, event ? event.title : '', config.min]);

    if (!isOpen || !event) return null;

    const validateStep1 = () => {
        const newErrors = {};

        if (isTeamEvent) {
            const emails = new Set();
            const mobiles = new Set();

            // Validate each member based on teamSize
            for (let i = 0; i < teamSize; i++) {
                const member = teamData[i];
                if (!member.firstName.trim()) newErrors[`details_${i}_firstName`] = `Member ${i + 1} First Name is required`;
                if (!member.middleName.trim()) newErrors[`details_${i}_middleName`] = `Member ${i + 1} Middle Name is required`;
                if (!member.lastName.trim()) newErrors[`details_${i}_lastName`] = `Member ${i + 1} Last Name is required`;

                if (!member.mobile.trim()) {
                    newErrors[`details_${i}_mobile`] = `Member ${i + 1} Mobile is required`;
                } else if (!/^\d{10}$/.test(member.mobile)) {
                    newErrors[`details_${i}_mobile`] = `Member ${i + 1} Mobile must be 10 digits`;
                } else if (mobiles.has(member.mobile)) {
                    newErrors[`details_${i}_mobile`] = `Duplicate Mobile Number`;
                } else {
                    mobiles.add(member.mobile);
                }

                if (!member.email.trim()) {
                    newErrors[`details_${i}_email`] = `Member ${i + 1} Email is required`;
                } else if (!/\S+@\S+\.\S/.test(member.email)) {
                    newErrors[`details_${i}_email`] = `Member ${i + 1} Email is invalid`;
                } else if (emails.has(member.email)) {
                    newErrors[`details_${i}_email`] = `Duplicate Email Address`;
                } else {
                    emails.add(member.email);
                }

                if (!member.college.trim()) newErrors[`details_${i}_college`] = `Member ${i + 1} College is required`;
            }
        } else {
            // Standard validation for Individual Events (Always Split)
            if (!formData.firstName.trim()) newErrors.firstName = "First Name is required";
            if (!formData.middleName.trim()) newErrors.middleName = "Middle Name is required";
            if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";

            if (!formData.mobile.trim()) {
                newErrors.mobile = "Mobile number is required";
            } else if (!/^\d{10}$/.test(formData.mobile)) {
                newErrors.mobile = "Mobile number must be 10 digits";
            }

            if (!formData.email.trim()) {
                newErrors.email = "Email is required";
            } else if (!/\S+@\S+\.\S/.test(formData.email)) {
                newErrors.email = "Email is invalid";
            }

            if (!formData.college.trim()) newErrors.college = "College name is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateStep1()) {
            setStep(2);
        }
    };



    const handleFinish = async () => {
        if (!formData.transactionId.trim()) {
            setErrors(prev => ({ ...prev, transactionId: "Transaction ID is required" }));
            return;
        }

        setIsSubmitting(true);
        try {
            // Prepare data based on event type
            const registrationData = {
                ...formData,
                event: event.title,
                type: isTeamEvent ? 'team' : 'individual',
                teamMembers: isTeamEvent ? teamData.slice(0, teamSize) : [],
                amount: amount,
                paymentStatus: 'pending_verification' // Directly setting status as we have transaction ID
            };

            await registerUser(registrationData);

            alert("Registration successful! Your Transaction ID has been recorded. We will verify and confirm shortly.");
            onClose();
        } catch (error) {
            console.error("Registration Error:", error);
            alert("Registration failed: " + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleTeamChange = (index, field, value) => {
        const updatedTeam = [...teamData];
        updatedTeam[index] = { ...updatedTeam[index], [field]: value };
        setTeamData(updatedTeam);

        const errorKey = `details_${index}_${field}`;
        if (errors[errorKey]) {
            setErrors(prev => ({ ...prev, [errorKey]: null }));
        }
    };

    const handleDownloadQR = () => {
        const qrPath = eventDetails[event.title]?.qrPath;
        if (qrPath) {
            const downloadLink = document.createElement("a");
            downloadLink.href = qrPath;
            downloadLink.download = `${event.title}-QR.jpeg`;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        } else {
            // Fallback for dynamic QR if needed
            const svg = document.querySelector(".qrcode-container svg");
            if (svg) {
                const svgData = new XMLSerializer().serializeToString(svg);
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");
                const img = new Image();
                img.onload = () => {
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);
                    const pngFile = canvas.toDataURL("image/png");
                    const downloadLink = document.createElement("a");
                    downloadLink.download = `${event.title}-QR.png`;
                    downloadLink.href = pngFile;
                    downloadLink.click();
                };
                img.src = "data:image/svg+xml;base64," + btoa(svgData);
            }
        }
    };

    const calculateAmount = () => {
        if (isTeamEvent) {
            return teamSize * config.price;
        }
        return config.price;
    };

    const amount = calculateAmount();

    return (
        <AnimatePresence>
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(2, 6, 4, 0.84)',
                    backdropFilter: 'blur(6px)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000,
                    padding: '1rem'
                }}
                    onClick={onClose}
                >
                    <motion.div
                        className="pixel-card"
                        style={{
                            width: '92%',
                            maxWidth: '520px',
                            background: 'linear-gradient(160deg, #0d1e15 0%, #06100b 100%)',
                            borderColor: 'rgba(52, 211, 153, 0.5)',
                            position: 'relative',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            padding: 'clamp(1.1rem, 4vw, 1.75rem)'
                        }}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '1.5rem',
                            borderBottom: '1px solid rgba(212, 201, 168, 0.25)',
                            paddingBottom: '1rem'
                        }}>
                            <div>
                                <h2 style={{ fontSize: '1.4rem', color: '#6ee7b7' }}>{event.title}</h2>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                                    Step {step} of 2: {step === 1 ? 'Details' : 'Payment'}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                style={{
                                    fontSize: '1.5rem',
                                    cursor: 'pointer',
                                    color: 'var(--color-text-light)'
                                }}
                            >
                                &times;
                            </button>
                        </div>

                        {/* Content */}
                        <div>
                            {step === 1 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>

                                    {isTeamEvent && config.min !== config.max && (
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Number of Participants:</label>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                {Array.from({ length: config.max - config.min + 1 }, (_, i) => config.min + i).map(num => (
                                                    <Button
                                                        key={num}
                                                        variant={teamSize === num ? 'primary' : 'outline'}
                                                        onClick={() => setTeamSize(num)}
                                                        style={{ flex: 1 }}
                                                    >
                                                        {num}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {isTeamEvent ? (
                                        Array.from({ length: teamSize }).map((_, index) => (
                                            <div key={index} style={{ border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
                                                <h4 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Member {index + 1}</h4>
                                                <FormInput
                                                    label="First Name"
                                                    value={teamData[index].firstName}
                                                    onChange={(e) => handleTeamChange(index, 'firstName', e.target.value)}
                                                    error={errors[`details_${index}_firstName`]}
                                                    placeholder="First Name"
                                                    required
                                                />
                                                <FormInput
                                                    label="Middle Name"
                                                    value={teamData[index].middleName}
                                                    onChange={(e) => handleTeamChange(index, 'middleName', e.target.value)}
                                                    error={errors[`details_${index}_middleName`]}
                                                    placeholder="Middle Name"
                                                    required
                                                />
                                                <FormInput
                                                    label="Last Name"
                                                    value={teamData[index].lastName}
                                                    onChange={(e) => handleTeamChange(index, 'lastName', e.target.value)}
                                                    error={errors[`details_${index}_lastName`]}
                                                    placeholder="Last Name"
                                                    required
                                                />
                                                <FormInput
                                                    label="Mobile"
                                                    value={teamData[index].mobile}
                                                    onChange={(e) => handleTeamChange(index, 'mobile', e.target.value)}
                                                    error={errors[`details_${index}_mobile`]}
                                                    placeholder="Mobile Number"
                                                    type="tel"
                                                    required
                                                    maxLength={10}
                                                />
                                                <FormInput
                                                    label="Email"
                                                    value={teamData[index].email}
                                                    onChange={(e) => handleTeamChange(index, 'email', e.target.value)}
                                                    error={errors[`details_${index}_email`]}
                                                    placeholder="Email Address"
                                                    type="email"
                                                    required
                                                />
                                                <FormInput
                                                    label="College"
                                                    value={teamData[index].college}
                                                    onChange={(e) => handleTeamChange(index, 'college', e.target.value)}
                                                    error={errors[`details_${index}_college`]}
                                                    placeholder="College Name"
                                                    required
                                                />
                                            </div>
                                        ))
                                    ) : (
                                        <>
                                            <FormInput
                                                label="First Name"
                                                name="firstName"
                                                placeholder="First Name"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                error={errors.firstName}
                                                required
                                            />
                                            <FormInput
                                                label="Middle Name"
                                                name="middleName"
                                                placeholder="Middle Name"
                                                value={formData.middleName}
                                                onChange={handleChange}
                                                error={errors.middleName}
                                                required
                                            />
                                            <FormInput
                                                label="Last Name"
                                                name="lastName"
                                                placeholder="Last Name"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                error={errors.lastName}
                                                required
                                            />

                                            <FormInput
                                                label="Mobile Number"
                                                name="mobile"
                                                placeholder="Enter 10-digit mobile number"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                error={errors.mobile}
                                                type="tel"
                                                required
                                                maxLength={10}
                                            />
                                            <FormInput
                                                label="Email Address"
                                                name="email"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                error={errors.email}
                                                type="email"
                                                required
                                            />
                                            <FormInput
                                                label="College Name"
                                                name="college"
                                                placeholder="Enter your college name"
                                                value={formData.college}
                                                onChange={handleChange}
                                                error={errors.college}
                                                required
                                            />
                                        </>
                                    )}

                                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                                        <Button onClick={handleNext} variant="primary">
                                            Next &rarr;
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>

                                    <div className="qrcode-container">
                                        <QRCard
                                            value={`upi://pay?pa=${upiId}&pn=Technova&am=${amount}&tn=${event.title} Registration`}
                                            image={eventDetails[event.title]?.qrPath}
                                            title="Scan & Pay"
                                            amount={amount}
                                            description={`Registration Fee for ${event.title} (${isTeamEvent ? `${teamSize} Members` : 'Individual'})`}
                                        />
                                    </div>

                                    <div style={{ width: '100%' }}>
                                        <FormInput
                                            label="Transaction ID"
                                            name="transactionId"
                                            placeholder="Enter Payment Transaction ID"
                                            value={formData.transactionId}
                                            onChange={handleChange}
                                            error={errors.transactionId}
                                            required
                                        />
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', marginTop: '-0.5rem', marginBottom: '1rem' }}>
                                            * Please complete the payment and enter the Transaction ID to verify.
                                        </p>

                                        {/* For Reference Section */}
                                        <div style={{ marginTop: '1.5rem', borderTop: '1px dashed #cbd5e1', paddingTop: '1rem' }}>
                                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                                                For Reference (UPI ID Screenshot):
                                            </p>
                                            <div style={{
                                                width: '100%',
                                                height: 'auto',
                                                minHeight: '150px',
                                                backgroundColor: 'rgba(4, 12, 8, 0.9)',
                                                borderRadius: '0.5rem',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                border: '1.5px dashed rgba(212, 201, 168, 0.35)',
                                                overflow: 'hidden'
                                            }}>
                                                <img
                                                    src="/referenceimage.jpeg"
                                                    alt="UPI ID Reference"
                                                    style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                        e.target.parentNode.innerHTML = '<span style="color: #94a3b8; font-size: 0.8rem; text-align: center; padding: 1rem;">[ Insert your UPI ID screenshot here ]</span>';
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                                        <Button
                                            onClick={() => setStep(1)}
                                            variant="outline"
                                            fullWidth
                                        >
                                            &larr; Back
                                        </Button>
                                        <Button
                                            onClick={handleDownloadQR}
                                            variant="secondary"
                                            fullWidth
                                        >
                                            Download QR
                                        </Button>
                                    </div>
                                    <Button
                                        onClick={handleFinish}
                                        variant="primary"
                                        fullWidth
                                        isLoading={isSubmitting}
                                    >
                                        Finish Registration
                                    </Button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default RegistrationModal;
