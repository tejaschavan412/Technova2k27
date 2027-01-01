import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import QRCard from '../components/QRCard';
import Button from '../components/Button';
import { verifyPayment } from '../services/api';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { eventDetails } from '../components/commonData';

const Payment = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [transactionId, setTransactionId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Redirect if no user data (direct access)
    useEffect(() => {
        if (!state?.user) {
            navigate('/register');
        }
    }, [state, navigate]);

    if (!state?.user) return null;

    const { user } = state;
    const amount = 500; // Hardcoded fee
    const upiId = 'technova@upi'; // Mock UPI ID

    const handleVerify = async () => {
        if (!transactionId.trim()) {
            setError('Please enter the Transaction ID.');
            return;
        }

        setIsSubmitting(true);
        setError('');
        try {
            const result = await verifyPayment(user.id, transactionId);
            if (result.success) {
                navigate('/confirmation', { state: { referenceId: result.referenceId, user } });
            }
        } catch (err) {
            setError(err.message || 'Verification failed. Please check the Transaction ID.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Layout>
            <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
                <div className="text-center" style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>Complete Payment</h2>
                    <p style={{ color: 'var(--color-text-light)' }}>Scan the QR code to pay the registration fee.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem',
                    alignItems: 'start'
                }}>
                    {/* QR Code Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <QRCard
                            value={`upi://pay?pa=${upiId}&pn=Technova&am=${amount}&cu=INR`}
                            image={eventDetails[user.event]?.qrPath}
                            title="Official Event UPI"
                            amount={amount}
                            description={`ID: ${upiId}`}
                        />
                    </div>

                    {/* Transaction ID Section */}
                    <div style={{
                        backgroundColor: 'white',
                        padding: '2rem',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid #e2e8f0'
                    }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle size={20} /> Verify Payment
                        </h3>

                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>
                            After paying, enter the Transaction ID / Reference Number below.
                        </p>

                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Transaction ID (UTR)
                            </label>
                            <input
                                type="text"
                                value={transactionId}
                                onChange={(e) => setTransactionId(e.target.value)}
                                placeholder="e.g. 123456789012"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid #cbd5e1',
                                    outline: 'none',
                                    fontFamily: 'monospace'
                                }}
                            />
                        </div>

                        {/* For Reference Section */}
                        <div style={{ marginTop: '1.5rem', borderTop: '1px dashed #cbd5e1', paddingTop: '1rem', marginBottom: '2rem' }}>
                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                                For Reference (UPI ID Screenshot):
                            </p>
                            <div style={{
                                width: '100%',
                                height: 'auto',
                                minHeight: '150px',
                                backgroundColor: '#fafffe',
                                borderRadius: 'var(--radius-md)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                border: '2px dashed #cbd5e1',
                                overflow: 'hidden'
                            }}>
                                <img
                                    src="/path/to/upi-screenshot.png"
                                    alt="UPI ID Reference"
                                    style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentNode.innerHTML = '<span style="color: #94a3b8; font-size: 0.8rem; text-align: center; padding: 1rem;">[ Insert your UPI ID screenshot here ]</span>';
                                    }}
                                />
                            </div>
                        </div>

                        {error && (
                            <div style={{
                                display: 'flex',
                                gap: '0.5rem',
                                color: '#b91c1c',
                                fontSize: '0.875rem',
                                marginBottom: '1.5rem',
                                alignItems: 'center'
                            }}>
                                <AlertCircle size={16} /> {error}
                            </div>
                        )}

                        <Button
                            variant="primary"
                            fullWidth
                            onClick={handleVerify}
                            disabled={!transactionId.trim()}
                            isLoading={isSubmitting}
                        >
                            Verify & Complete Registration
                        </Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Payment;
