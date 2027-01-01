import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--color-primary)',
            color: '#94a3b8',
            padding: '2rem 0',
            marginTop: 'auto'
        }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '0.5rem' }}>© 2027 Technova College Event. All rights reserved.</p>
                <p style={{ fontSize: '0.875rem' }}>
                    Securely processed. For support, contact <a href="mailto:support@technova.edu" style={{ color: 'var(--color-accent)' }}>support@technova.edu</a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
