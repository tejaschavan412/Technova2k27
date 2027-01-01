import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const ClosedMessageModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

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
                        backgroundColor: 'rgba(2, 6, 4, 0.84)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 3000,
                        padding: '1rem',
                        backdropFilter: 'blur(6px)',
                    }}
                    onClick={onClose}
                >
                    <motion.div
                        className="pixel-card"
                        style={{
                            width: '90%',
                            maxWidth: '500px',
                            background: 'linear-gradient(160deg, #0d1e15 0%, #06100b 100%)',
                            position: 'relative',
                            padding: '2.2rem 2rem',
                            textAlign: 'center',
                            border: '1.5px solid rgba(52, 211, 153, 0.6)',
                            boxShadow: '0 18px 50px rgba(0, 0, 0, 0.85), 0 0 28px rgba(16, 185, 129, 0.25)',
                        }}
                        initial={{ scale: 0.85, opacity: 0, y: 18 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.85, opacity: 0, y: 18 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{ fontSize: '3.2rem', marginBottom: '1.25rem' }}>
                            ◈
                        </div>

                        <h2
                            style={{
                                fontSize: '1.55rem',
                                color: '#6ee7b7',
                                marginBottom: '1rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                            }}
                        >
                            Trial Sealed
                        </h2>

                        <p
                            style={{
                                fontSize: '1rem',
                                lineHeight: '1.65',
                                color: '#d1e7db',
                                marginBottom: '1.6rem',
                            }}
                        >
                            Thank you for your incredible enthusiasm. <br />
                            This trial is currently <span style={{ fontWeight: 'bold', color: '#f87171' }}>FULL</span>.
                        </p>

                        <div
                            style={{
                                padding: '0.9rem 1rem',
                                backgroundColor: 'rgba(6, 59, 34, 0.4)',
                                border: '1px dashed rgba(212, 201, 168, 0.5)',
                                borderRadius: '6px',
                                marginBottom: '1.75rem',
                            }}
                        >
                            <p
                                style={{
                                    margin: 0,
                                    fontWeight: 'bold',
                                    color: 'var(--color-accent)',
                                    fontSize: '1.05rem',
                                    fontFamily: 'var(--font-heading)',
                                    letterSpacing: '0.08em',
                                }}
                            >
                                See you at Technova 2K27
                            </p>
                        </div>

                        <Button onClick={onClose} variant="primary">
                            Understood
                        </Button>

                        <button
                            onClick={onClose}
                            aria-label="Close modal"
                            style={{
                                position: 'absolute',
                                top: '12px',
                                right: '14px',
                                background: 'transparent',
                                border: 'none',
                                fontSize: '1.6rem',
                                cursor: 'pointer',
                                color: 'var(--color-accent)',
                            }}
                        >
                            &times;
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ClosedMessageModal;
