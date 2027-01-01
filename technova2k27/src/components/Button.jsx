import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    type = 'button',
    onClick,
    disabled = false,
    fullWidth = false,
    isLoading = false,
    className = '',
    style = {},
}) => {
    const [isPressed, setIsPressed] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);

    const baseStyle = {
        padding: '0.72rem 1.35rem',
        borderRadius: '4px',
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(0.72rem, 1.5vw, 0.82rem)',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled || isLoading ? 0.65 : 1,
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
        width: fullWidth ? '100%' : 'auto',
        transform: isPressed ? 'translateY(1px) scale(0.98)' : isHovered && !disabled ? 'translateY(-1px)' : 'none',
        position: 'relative',
        userSelect: 'none',
    };

    const variants = {
        primary: {
            background: isHovered
                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                : 'linear-gradient(135deg, #0d7a4a 0%, #064427 100%)',
            color: '#f5f0e0',
            border: isHovered ? '1.5px solid #6ee7b7' : '1.5px solid var(--color-accent)',
            boxShadow: isHovered
                ? '0 0 22px rgba(16, 185, 129, 0.55), 0 6px 18px rgba(0, 0, 0, 0.6)'
                : '0 4px 16px rgba(0, 0, 0, 0.55), 0 0 12px rgba(16, 185, 129, 0.22)',
        },
        secondary: {
            background: isHovered
                ? 'linear-gradient(135deg, #e5dec9 0%, #b8b2a0 100%)'
                : 'linear-gradient(135deg, #d4c9a8 0%, #9c957d 100%)',
            color: '#06130c',
            border: '1.5px solid #f5f0e0',
            boxShadow: isHovered
                ? '0 0 18px rgba(212, 201, 168, 0.45)'
                : '0 4px 14px rgba(0, 0, 0, 0.5)',
        },
        accent: {
            background: 'linear-gradient(135deg, #d4c9a8 0%, #a89f84 100%)',
            color: '#050c08',
            border: '1.5px solid #f5f0e0',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.5)',
        },
        outline: {
            background: isHovered ? 'rgba(16, 185, 129, 0.16)' : 'rgba(6, 18, 12, 0.65)',
            color: isHovered ? '#6ee7b7' : 'var(--color-metal-bright)',
            border: isHovered ? '1.5px solid #34d399' : '1.5px solid rgba(212, 201, 168, 0.52)',
            boxShadow: isHovered ? '0 0 16px rgba(16, 185, 129, 0.25)' : 'none',
        },
    };

    return (
        <button
            className={className}
            type={type}
            onClick={!disabled && !isLoading ? onClick : undefined}
            onMouseDown={() => !disabled && setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => {
                setIsPressed(false);
                setIsHovered(false);
            }}
            onTouchStart={() => !disabled && setIsPressed(true)}
            onTouchEnd={() => setIsPressed(false)}
            onTouchCancel={() => setIsPressed(false)}
            style={{ ...baseStyle, ...variants[variant], ...style }}
            disabled={disabled || isLoading}
            aria-busy={isLoading}
        >
            {isLoading ? 'LOADING...' : children}
        </button>
    );
};

export default Button;
