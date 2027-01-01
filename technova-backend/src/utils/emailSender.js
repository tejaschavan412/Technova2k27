const https = require('https');
require('dotenv').config();

// Send email using Brevo (Sendinblue) HTTP API
// Free tier: 300 emails/day, no domain needed — just verify sender email
const sendEmail = async ({ to, subject, html, text }) => {
    return new Promise((resolve, reject) => {
        const apiKey = process.env.BREVO_API_KEY;

        if (!apiKey) {
            return reject(new Error('BREVO_API_KEY is not set in environment variables'));
        }

        const recipients = Array.isArray(to) ? to : [to];
        const toList = recipients.map(email => ({ email }));

        // Parse the MAIL_FROM env var into name + email
        const mailFrom = process.env.MAIL_FROM || 'Technova 2k27 <technova.dyppoly@gmail.com>';
        const fromMatch = mailFrom.match(/^(.*?)\s*<(.+?)>$/);
        const senderName = fromMatch ? fromMatch[1].trim() : 'Technova 2k27';
        const senderEmail = fromMatch ? fromMatch[2].trim() : 'technova.dyppoly@gmail.com';

        const payload = JSON.stringify({
            sender: { name: senderName, email: senderEmail },
            to: toList,
            subject,
            htmlContent: html,
            textContent: text
        });

        const options = {
            hostname: 'api.brevo.com',
            path: '/v3/smtp/email',
            method: 'POST',
            headers: {
                'api-key': apiKey,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(payload)
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    console.log('Email sent via Brevo:', res.statusCode, data);
                    resolve({ success: true, data });
                } else {
                    console.error('Brevo API error:', res.statusCode, data);
                    reject(new Error(`Brevo API error ${res.statusCode}: ${data}`));
                }
            });
        });

        req.on('error', (err) => {
            console.error('Network error calling Brevo:', err);
            reject(err);
        });

        req.write(payload);
        req.end();
    });
};

module.exports = { sendEmail };
