const express = require('express');
const router = express.Router();
const { handleRegistrationEmail, handlePaymentVerifiedEmail } = require('../controllers/emailController');
const { z } = require('zod');

// Validation Schemas
const registrationSchema = z.object({
    eventName: z.string(),
    college: z.string(),
    teamMembers: z.array(z.any()), // Allow objects for member details
    emails: z.array(z.string().email()),
    transactionId: z.string(),
    name: z.string().optional(),
    phone: z.string().optional(),
    type: z.string().optional(),
    amount: z.number().optional()
});

const verificationSchema = z.object({
    registrationId: z.string(),
    eventName: z.string(),
    teamMembers: z.array(z.any()), // Allow objects for member details
    emails: z.array(z.string().email())
});

// Middleware for validation
const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        res.status(400).json({ error: error.errors });
    }
};

router.post('/send-registration-email', validate(registrationSchema), handleRegistrationEmail);
router.post('/send-payment-verified-email', validate(verificationSchema), handlePaymentVerifiedEmail);

module.exports = router;
