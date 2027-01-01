import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { eventRules, eventDetails } from './commonData';
import Button from './Button';

const RulesModal = ({ isOpen, onClose, event }) => {
    if (!isOpen || !event) return null;

    const currentRules = eventRules[event.title];
    const details = eventDetails[event.title];

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(2, 6, 4, 0.82)',
                        backdropFilter: 'blur(6px)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 2000,
                        padding: '1rem',
                    }}
                    onClick={onClose}
                >
                    <motion.div
                        className="pixel-card mobile-slide-up"
                        style={{
                            width: '92%',
                            maxWidth: '620px',
                            background: 'linear-gradient(160deg, #0d1e15 0%, #06100b 100%)',
                            position: 'relative',
                            maxHeight: '88vh',
                            display: 'flex',
                            flexDirection: 'column',
                            padding: 'clamp(1.1rem, 4vw, 1.75rem)',
                            borderColor: 'rgba(52, 211, 153, 0.5)',
                        }}
                        initial={{ scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.92, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '1rem',
                                borderBottom: '1px solid rgba(212, 201, 168, 0.25)',
                                paddingBottom: '0.9rem',
                            }}
                        >
                            <h2 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.45rem)', color: '#6ee7b7', margin: 0 }}>
                                {event.title} Rules
                            </h2>
                            <button
                                onClick={onClose}
                                aria-label="Close rules"
                                style={{
                                    fontSize: '1.7rem',
                                    lineHeight: 1,
                                    cursor: 'pointer',
                                    color: 'var(--color-accent)',
                                    background: 'none',
                                    border: 'none',
                                    padding: '0 0.25rem',
                                }}
                            >
                                &times;
                            </button>
                        </div>

                        {/* Content */}
                        <div style={{ overflowY: 'auto', paddingRight: '0.5rem', fontSize: '0.92rem', lineHeight: '1.65', color: '#e2f5ea' }}>
                            {currentRules ? (
                                currentRules.map((rule, index) => (
                                    <p key={index} style={{ marginBottom: '0.7rem', color: '#dceee4' }}>
                                        {rule}
                                    </p>
                                ))
                            ) : (
                                <p>No rules available.</p>
                            )}

                            {details && (
                                <div
                                    style={{
                                        marginTop: '1.4rem',
                                        padding: '1rem 1.1rem',
                                        background: 'rgba(6, 59, 34, 0.35)',
                                        border: '1px solid rgba(52, 211, 153, 0.35)',
                                        borderRadius: '6px',
                                    }}
                                >
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.9rem', color: 'var(--color-text-main)' }}>
                                        Entry Fees: <span style={{ color: '#6ee7b7' }}>{details.feeStr}</span>
                                    </p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                                        <p style={{ fontWeight: 'bold', margin: 0, color: 'var(--color-text-main)' }}>
                                            Contact: <span style={{ color: 'var(--color-accent)' }}>{details.contactName}</span>
                                        </p>
                                        <Button
                                            variant="primary"
                                            onClick={() => (window.location.href = `tel:${details.contactPhone}`)}
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.78rem' }}
                                        >
                                            📞 Call {details.contactPhone}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default RulesModal;
