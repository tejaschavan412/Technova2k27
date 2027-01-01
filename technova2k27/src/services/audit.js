/**
 * Audit Service
 * Handles secure logging of critical actions.
 * In a real app, this would send data to a secure backend endpoint.
 * Here, we simulate an immutable log in localStorage.
 */

const AUDIT_LOG_KEY = 'technova_audit_log';

export const logAction = (action, metadata = {}) => {
    const entry = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        action,
        metadata,
        integrityHash: 'simulated_hash_' + Date.now() // Mocking integrity check
    };

    try {
        const currentLogs = JSON.parse(localStorage.getItem(AUDIT_LOG_KEY) || '[]');
        // Append new log (append-only logic simulation)
        const newLogs = [...currentLogs, entry];
        localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(newLogs));

        // In production, this would be:
        // navigator.sendBeacon('/api/audit', JSON.stringify(entry));

        console.log('[AUDIT]', action, entry);
    } catch (error) {
        console.error('Audit logging failed', error);
    }
};

export const getLogs = () => {
    // Only for admin/debugging purposes
    return JSON.parse(localStorage.getItem(AUDIT_LOG_KEY) || '[]');
};
