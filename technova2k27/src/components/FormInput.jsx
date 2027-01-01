import React from 'react';

const FormInput = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    error,
    placeholder,
    required = false,
    ...props
}) => {
    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.45rem',
        marginBottom: '1rem',
        width: '100%',
    };

    const labelStyle = {
        fontSize: '0.82rem',
        fontWeight: '600',
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.05em',
        color: 'var(--color-accent)',
    };

    const inputStyle = {
        padding: '0.75rem 0.9rem',
        borderRadius: 'var(--radius-md)',
        border: error ? '1px solid var(--color-error)' : '1px solid rgba(212, 201, 168, 0.35)',
        backgroundColor: 'rgba(3, 10, 7, 0.9)',
        fontSize: '0.96rem',
        color: '#ecfdf5',
        width: '100%',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        fontFamily: 'var(--font-body)',
    };

    return (
        <div style={containerStyle}>
            {label && (
                <label htmlFor={name} style={labelStyle}>
                    {label} {required && <span style={{ color: 'var(--color-error)' }}>*</span>}
                </label>
            )}
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                style={inputStyle}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                {...props}
            />
            {error && (
                <span id={`${name}-error`} style={{ fontSize: '0.75rem', color: 'var(--color-error)' }}>
                    {error}
                </span>
            )}
        </div>
    );
};

export default FormInput;
