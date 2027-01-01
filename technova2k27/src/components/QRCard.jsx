import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const QRCard = ({ value, title, description, amount, image }) => {
    const cardStyle = {
        background: 'rgba(6, 18, 12, 0.95)',
        padding: 'clamp(1rem, 4vw, 1.75rem)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        textAlign: 'center',
        maxWidth: '350px',
        width: '100%',
        margin: '0 auto',
        border: '1px solid rgba(52, 211, 153, 0.45)',
    };

    const amountStyle = {
        fontSize: '2rem',
        fontWeight: '700',
        color: '#6ee7b7',
        margin: '0.9rem 0',
        fontFamily: 'var(--font-heading)',
    };

    const noteStyle = {
        fontSize: '0.84rem',
        color: 'var(--color-text-muted)',
        marginTop: '0.85rem',
    };

    return (
        <div style={cardStyle}>
            {title && <h3 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>{title}</h3>}

            {/* Keep crisp white backing behind QR code so phone scanners read reliably */}
            <div style={{ background: '#ffffff', padding: '10px', borderRadius: '6px', display: 'inline-block' }}>
                {image ? (
                    <img
                        src={image}
                        alt="Payment QR"
                        style={{ width: 200, height: 200, objectFit: 'contain', display: 'block' }}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://via.placeholder.com/200?text=QR+Not+Found';
                        }}
                    />
                ) : value ? (
                    <QRCodeSVG value={value} size={200} level="H" includeMargin={true} />
                ) : (
                    <div style={{ width: 200, height: 200, background: '#f1f5f9', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Loading QR...
                    </div>
                )}
            </div>

            {amount && <div style={amountStyle}>₹{amount}</div>}
            {description && <p style={{ color: 'var(--color-text-main)' }}>{description}</p>}

            <p style={noteStyle}>
                Scan securely with any UPI app.
            </p>
        </div>
    );
};

export default QRCard;
