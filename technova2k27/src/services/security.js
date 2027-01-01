/**
 * Security Service
 * Handles input sanitization and validation to prevent XSS and other injection attacks.
 */

// Simple HTML entity encoding to prevent basic XSS
export const sanitizeInput = (str) => {
    if (typeof str !== 'string') return str;
    return str.replace(/[&<>"'/]/g, (char) => {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            '/': '&#x2F;',
        };
        return map[char];
    });
};

export const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
};

export const validatePhone = (phone) => {
    const re = /^[0-9]{10}$/; // Basic 10 digit validation
    return re.test(String(phone));
};

export const validateFileType = (file, allowedTypes = ['image/png', 'image/jpeg', 'image/jpg']) => {
    if (!file) return false;
    return allowedTypes.includes(file.type);
};

export const validateFileSize = (file, maxSizeInBytes = 2 * 1024 * 1024) => { // Default 2MB
    if (!file) return false;
    return file.size <= maxSizeInBytes;
};
