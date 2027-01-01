import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { CheckCircle, Download } from 'lucide-react';

const Confirmation = () => {
    const { state } = useLocation();

    if (!state?.referenceId) {
        return <Navigate to="/" />;
    }

    const { referenceId, user } = state;

    return (
        <Layout>
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center', maxWidth: '600px' }}>
                <div style={{
                    backgroundColor: 'white',
                    padding: '3rem 2rem',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    borderTop: '4px solid var(--color-success)'
                }}>
                    <CheckCircle size={64} color="var(--color-success)" style={{ margin: '0 auto 1.5rem' }} />

                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-primary)' }}>
                        Registration Successful!
                    </h1>

                    <p style={{ fontSize: '1.125rem', color: 'var(--color-text-light)', marginBottom: '2rem' }}>
                        Thank you, <b>{user.name}</b>. Your seat has been confirmed.
                    </p>

                    <div style={{
                        backgroundColor: '#f8fafc',
                        padding: '1.5rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '2rem',
                        textAlign: 'left'
                    }}>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', marginBottom: '0.5rem' }}>Reference ID:</p>
                        <code style={{
                            display: 'block',
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            color: 'var(--color-primary)',
                            fontFamily: 'monospace'
                        }}>
                            {referenceId}
                        </code>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Button variant="outline" onClick={() => window.print()}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Download size={18} /> Download Ticket
                            </span>
                        </Button>
                        <Link to="/">
                            <Button variant="primary">Back to Home</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Confirmation;
