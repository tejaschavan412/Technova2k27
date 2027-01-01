import React, { useState } from 'react';
import { motion } from 'framer-motion';

const commands = [
    {
        cmd: 'ABOUT_US',
        type: 'text',
        output: 'Technova 2K25 is a college event organized by Dr. DY Patil Polytechnic, Kasaba Bawda, Kolhapur. It is a technical fest that showcases students\' talents through various technical and innovative competitions. The event provides a platform for students to present posters, demonstrate graphic skills, participate in paper presentations, and compete in multiple events. It offers an opportunity to enhance their skills and win exciting prizes! Join us for an unforgettable experience filled with innovation, creativity, and celebration. Let\'s make Technova 2K25 a grand success!'
    },
    {
        cmd: 'SCHEDULE',
        type: 'text',
        output: '>> 12th March 2027\n>> Gates Open: 09:30 AM'
    },
    {
        cmd: 'LOCATION',
        type: 'component',
        output: (
            <div style={{ width: '100%', height: '300px', border: '1px solid var(--color-primary)', marginTop: '1rem', position: 'relative', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(16, 185, 129, 0.12)',
                    pointerEvents: 'none',
                    zIndex: 2,
                    boxShadow: 'inset 0 0 24px rgba(0, 0, 0, 0.85)'
                }}></div>
                <iframe
                    src="https://maps.google.com/maps?q=Dr%20D%20Y%20Patil%20Polytechnic%2C%20Kasaba%20Bawada%2C%20Kolhapur&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(100%) invert(92%) sepia(60%) hue-rotate(95deg) contrast(125%)' }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Sanctum Location Map"
                ></iframe>
            </div>
        )
    },
    {
        cmd: 'PRIZES',
        type: 'text',
        output: '🏆 Prizes worth ₹50,000\n🥇 Winners & Runner-ups: Cash Prizes\n📜 All Participants: Certificates'
    },
    {
        cmd: 'CONTACT',
        type: 'text',
        output: 'Atharva Tike: +91 97302 26754\nAryan Khot: +91 90112 20207\nVaibhav Mendake: +91 96995 04875\nAtharva Patil: +91 91722 00724'
    },
    {
        cmd: 'DEVELOPERS',
        type: 'component',
        output: (
            <div>
                <p style={{ color: 'var(--color-text-muted)' }}>Meet the minds behind Website:</p>
                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <strong style={{ display: 'block', marginBottom: '0.2rem', color: 'var(--color-metal-bright)' }}>Vaibhav Mendake</strong>
                        <a
                            href="https://www.linkedin.com/in/vaibhav-mendake-463591322?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#6ee7b7', textDecoration: 'none', borderBottom: '1px solid var(--color-primary)', fontSize: '0.9rem' }}
                        >
                            &gt; LinkedIn Profile
                        </a>
                    </div>
                    <div>
                        <strong style={{ display: 'block', marginBottom: '0.2rem', color: 'var(--color-metal-bright)' }}>Atharva Patil</strong>
                        <a
                            href="https://www.linkedin.com/in/atharva-patil-688721273?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#6ee7b7', textDecoration: 'none', borderBottom: '1px solid var(--color-primary)', fontSize: '0.9rem' }}
                        >
                            &gt; LinkedIn Profile
                        </a>
                    </div>
                </div>
            </div>
        )
    }
];

const Terminal = () => {
    const [activeOutput, setActiveOutput] = useState('Select a directive to execute...');
    const [activeType, setActiveType] = useState('text');
    const [activeCmd, setActiveCmd] = useState('');

    const handleCommand = (cmdObj) => {
        setActiveCmd(cmdObj.cmd);
        setActiveOutput('Decrypting dossier...');
        setActiveType('text');

        setTimeout(() => {
            setActiveOutput(cmdObj.output);
            setActiveType(cmdObj.type);
        }, 420);
    };

    return (
        <section id="terminal" className="container section-wrapper">
            <div className="text-center" style={{ marginBottom: '2.25rem' }}>
                <div className="doom-eyebrow">◈ COMMAND CONSOLE ◈</div>
                <h2
                    style={{
                        background: 'linear-gradient(180deg, #f5f0e0 0%, #c7bfa4 60%, #34d399 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    LATVERIA TERMINAL
                </h2>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                style={{
                    backgroundColor: 'rgba(5, 13, 9, 0.94)',
                    border: '1.5px solid rgba(212, 201, 168, 0.45)',
                    boxShadow: '0 16px 46px rgba(0, 0, 0, 0.8), 0 0 26px rgba(16, 185, 129, 0.2)',
                    fontFamily: 'var(--font-mono)',
                    color: '#ecfdf5',
                    maxWidth: '820px',
                    margin: '0 auto',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    backdropFilter: 'blur(12px)',
                }}
            >
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(90deg, #063b22, #0d5e37, #063b22)',
                    color: '#f5f0e0',
                    padding: '0.65rem 1.1rem',
                    fontWeight: 'bold',
                    fontSize: '0.82rem',
                    letterSpacing: '0.12em',
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(212, 201, 168, 0.35)',
                }}>
                    <span>DOOM_CORE_v2.7.exe</span>
                    <span style={{ color: '#6ee7b7' }}>● SOVEREIGN_MODE</span>
                </div>

                {/* Body */}
                <div style={{ padding: 'clamp(1rem, 4vw, 2rem)', minHeight: '300px' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
                            Welcome to Technova Doomsday System. Select a directive:
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                            {commands.map((c) => {
                                const active = activeCmd === c.cmd;
                                return (
                                    <button
                                        key={c.cmd}
                                        onClick={() => handleCommand(c)}
                                        style={{
                                            border: active ? '1px solid #34d399' : '1px solid rgba(212, 201, 168, 0.38)',
                                            background: active ? 'rgba(16, 185, 129, 0.22)' : 'rgba(10, 26, 18, 0.6)',
                                            color: active ? '#6ee7b7' : '#ecfdf5',
                                            padding: '0.5rem 0.95rem',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            fontFamily: 'inherit',
                                            fontSize: '0.8rem',
                                            letterSpacing: '0.06em',
                                            transition: 'all 0.2s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)';
                                            e.currentTarget.style.borderColor = '#34d399';
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!active) {
                                                e.currentTarget.style.background = 'rgba(10, 26, 18, 0.6)';
                                                e.currentTarget.style.borderColor = 'rgba(212, 201, 168, 0.38)';
                                            }
                                        }}
                                    >
                                        &gt; {c.cmd}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div style={{
                        borderTop: '1px dashed rgba(52, 211, 153, 0.45)',
                        paddingTop: '1.1rem',
                        whiteSpace: 'pre-line'
                    }}>
                        <p style={{ color: '#6ee7b7', marginBottom: '0.35rem' }}>
                            <span style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }}>$</span>
                            {activeCmd && <span>{activeCmd}</span>}
                        </p>

                        {activeType === 'text' ? (
                            <p style={{ marginTop: '0.4rem', lineHeight: '1.7', color: '#e2f5ea' }}>
                                {activeOutput}
                                <span className="animate-blink" style={{ color: '#34d399' }}>_</span>
                            </p>
                        ) : (
                            <div style={{ marginTop: '0.5rem' }}>
                                {activeOutput}
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Terminal;
