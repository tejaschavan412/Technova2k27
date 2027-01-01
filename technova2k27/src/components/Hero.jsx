import React from 'react';
import Button from './Button';
import DoomSigil from './DoomSigil';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section
            style={{
                position: 'relative',
                width: '100%',
                minHeight: 'calc(100vh - 76px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: 'clamp(3.5rem, 8vw, 5.5rem) clamp(1.25rem, 4vw, 2rem)',
            }}
        >
            {/* Atmospheric Latveria Citadel Backdrop */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'url(/latveria-hero.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center 35%',
                    opacity: 0.68,
                    filter: 'saturate(1.05) contrast(1.12) brightness(1.15)',
                    zIndex: 0,
                }}
            />

            {/* Obsidian-emerald gradient scrim for razor-sharp text contrast & seamless bottom blend */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(circle at 50% 42%, rgba(8, 38, 23, 0.22) 0%, rgba(4, 10, 7, 0.62) 68%, #050a07 100%), linear-gradient(180deg, rgba(5, 10, 7, 0.58) 0%, transparent 25%, rgba(5, 10, 7, 0.62) 82%, #050a07 100%)',
                    zIndex: 1,
                }}
            />

            {/* Giant centered glowing Doom Sorcery Sigil behind hero text */}
            <div
                aria-hidden="true"
                className="doom-spin-slow"
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 'min(640px, 92vw)',
                    height: 'min(640px, 92vw)',
                    marginLeft: 'calc(min(640px, 92vw) / -2)',
                    marginTop: 'calc(min(640px, 92vw) / -2)',
                    opacity: 0.2,
                    filter: 'drop-shadow(0 0 42px rgba(16, 185, 129, 0.38))',
                    pointerEvents: 'none',
                    zIndex: 2,
                }}
            >
                <DoomSigil variant="watermark" />
            </div>

            {/* Centered Monumental Hero Content */}
            <motion.div
                style={{
                    position: 'relative',
                    zIndex: 3,
                    width: '100%',
                    maxWidth: '860px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
            >
                <motion.div
                    className="doom-eyebrow"
                    style={{
                        maxWidth: '100%',
                        marginBottom: '1.35rem',
                        fontSize: 'clamp(0.62rem, 1.5vw, 0.75rem)',
                        letterSpacing: '0.18em',
                        justifyContent: 'center',
                        textAlign: 'center',
                    }}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    ◈ Dr. D. Y. Patil Polytechnic, Kolhapur ◈
                </motion.div>

                <motion.h1
                    style={{
                        marginBottom: '0.9rem',
                        lineHeight: 1.06,
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 900,
                        fontSize: 'clamp(2.5rem, 8.2vw, 5.6rem)',
                        letterSpacing: '0.08em',
                        textAlign: 'center',
                        background: 'linear-gradient(180deg, #faf6ea 0%, #d4c9a8 52%, #8e866e 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: 'drop-shadow(0 8px 30px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 28px rgba(16, 185, 129, 0.25))',
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14, duration: 0.6 }}
                >
                    TECHNOVA{' '}
                    <span
                        style={{
                            display: 'inline-block',
                            background: 'linear-gradient(180deg, #a7f3d0 0%, #10b981 55%, #047857 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        2K27
                    </span>
                </motion.h1>

                <motion.h2
                    style={{
                        marginBottom: '1.4rem',
                        fontSize: 'clamp(0.8rem, 2.2vw, 1.15rem)',
                        color: 'var(--color-accent)',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.26em',
                        textAlign: 'center',
                        textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
                    }}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28, duration: 0.55 }}
                >
                    Doomsday Edition // Realm of Latveria
                </motion.h2>

                <motion.p
                    style={{
                        marginBottom: '2.4rem',
                        maxWidth: '580px',
                        fontSize: 'clamp(0.92rem, 2vw, 1.12rem)',
                        color: '#d4e8dc',
                        lineHeight: 1.78,
                        textAlign: 'center',
                        textShadow: '0 2px 12px rgba(0, 0, 0, 0.9)',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.42, duration: 0.55 }}
                >
                    Enter the Latverian sanctum of technology. Seven trials are bound to the points of
                    the sorcery sigil — forge your code, unveil your ideas, and claim dominion.
                </motion.p>

                <motion.div
                    style={{
                        display: 'flex',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.56, duration: 0.55 }}
                >
                    <Button
                        variant="primary"
                        onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Enter The Sigil
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Command Terminal
                    </Button>
                </motion.div>

                {/* Subtle atmospheric coordinate footer inside Hero */}
                <motion.div
                    style={{
                        marginTop: '3rem',
                        display: 'inline-flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '1.25rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        letterSpacing: '0.18em',
                        color: 'rgba(212, 201, 168, 0.68)',
                        textTransform: 'uppercase',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.72, duration: 0.6 }}
                >
                    <span>◆ 7 Trials</span>
                    <span>◆ 12th March 2027</span>
                    <span>◆ ₹50,000 Prize Pool</span>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
