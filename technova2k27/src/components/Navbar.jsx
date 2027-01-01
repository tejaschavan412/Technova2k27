import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const navRef = useRef(null);

    const navLinks = [
        { name: 'Home', path: '/', isRoute: true },
        { name: 'Events', id: 'events', isScroll: true },
        { name: 'Gallery', id: 'gallery', isScroll: true },
        { name: 'Terminal', id: 'terminal', isScroll: true },
        { name: 'Admin', path: '/admin', isRoute: true },
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handleNav = (e, link) => {
        setIsOpen(false);

        if (link.isScroll) {
            e.preventDefault();
            if (location.pathname !== '/') {
                navigate('/');
                setTimeout(() => {
                    const el = document.getElementById(link.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 400);
            } else {
                setTimeout(() => {
                    const el = document.getElementById(link.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 150);
            }
        }
    };

    const isActive = (link) => {
        if (link.isRoute) return location.pathname === link.path;
        return false;
    };

    const menuVariants = {
        closed: {
            opacity: 0,
            height: 0,
            transition: { delay: 0.05, type: 'spring', stiffness: 400, damping: 40 },
        },
        open: {
            opacity: 1,
            height: 'auto',
            transition: { type: 'spring', stiffness: 400, damping: 40 },
        },
    };

    return (
        <nav
            ref={navRef}
            style={{
                backgroundColor: 'rgba(4, 10, 7, 0.84)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                borderBottom: '1px solid rgba(212, 201, 168, 0.28)',
                boxShadow: '0 6px 24px rgba(0, 0, 0, 0.55)',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                padding: '0.85rem 0',
            }}
        >
            <div
                className="container"
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                {/* Logo */}
                <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.85rem',
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.05rem, 3.8vw, 1.35rem)',
                        fontWeight: 800,
                        letterSpacing: '0.12em',
                        color: 'var(--color-metal-bright)',
                        textDecoration: 'none',
                        whiteSpace: 'nowrap',
                        textShadow: '0 0 18px rgba(16, 185, 129, 0.35)',
                    }}
                >
                    <div
                        style={{
                            width: '40px',
                            height: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <img
                            src="/logo.png"
                            alt="Technova Logo"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                transform: 'scale(1.3)',
                                filter: 'drop-shadow(0 0 8px rgba(52, 211, 153, 0.5))',
                            }}
                        />
                    </div>
                    <span>
                        TECH<span style={{ color: 'var(--color-primary-bright)' }}>NOVA</span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex" style={{ gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => {
                        const active = isActive(link);
                        return (
                            <Link
                                key={link.name}
                                to={link.isRoute ? link.path : `#${link.id}`}
                                onClick={(e) => handleNav(e, link)}
                                style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.12em',
                                    color: active ? 'var(--color-primary-bright)' : 'var(--color-metal-bright)',
                                    borderBottom: active ? '1.5px solid var(--color-primary-bright)' : '1.5px solid transparent',
                                    paddingBottom: '2px',
                                    transition: 'color 0.2s, border-color 0.2s',
                                    cursor: 'pointer',
                                }}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                    <div
                        style={{
                            border: '1px solid rgba(212, 201, 168, 0.55)',
                            background: 'rgba(6, 59, 34, 0.45)',
                            padding: '0.42rem 0.9rem',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontWeight: 'bold',
                            fontFamily: 'var(--font-heading)',
                            fontSize: '0.78rem',
                            letterSpacing: '0.12em',
                            color: 'var(--color-metal-bright)',
                            boxShadow: '0 0 14px rgba(16, 185, 129, 0.2)',
                        }}
                    >
                        <div
                            style={{
                                width: '9px',
                                height: '9px',
                                borderRadius: '50%',
                                backgroundColor: '#34d399',
                                boxShadow: '0 0 10px #34d399',
                            }}
                        />
                        2K27
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        style={{ color: 'var(--color-metal-bright)', padding: '0.25rem' }}
                        aria-label="Toggle Menu"
                    >
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <X size={28} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <Menu size={28} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="mobile-nav-dropdown"
                        className="md:hidden"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        style={{
                            overflow: 'hidden',
                            backgroundColor: 'rgba(5, 12, 8, 0.97)',
                            borderBottom: '1px solid rgba(212, 201, 168, 0.35)',
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            right: 0,
                            zIndex: 99,
                            boxShadow: '0 14px 30px rgba(0, 0, 0, 0.75)',
                        }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', padding: '0.75rem 1.25rem 1.25rem' }}>
                            {navLinks.map((link, i) => (
                                <Link
                                    key={link.name}
                                    to={link.isRoute ? link.path : `#${link.id}`}
                                    onClick={(e) => handleNav(e, link)}
                                    style={{
                                        fontFamily: 'var(--font-heading)',
                                        letterSpacing: '0.12em',
                                        color: isActive(link) ? 'var(--color-primary-bright)' : 'var(--color-metal-bright)',
                                        padding: '0.9rem 0',
                                        display: 'block',
                                        borderBottom: i !== navLinks.length - 1 ? '1px solid rgba(212, 201, 168, 0.14)' : 'none',
                                        fontSize: '0.95rem',
                                    }}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
