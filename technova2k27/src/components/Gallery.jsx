import React from 'react';
import { motion } from 'framer-motion';

const images = [
    { id: 1, title: 'TECHNOVA_2K25.IMG', url: '/img3.jpeg', desc: 'The massive turnout and electrifying energy at the main event.' },
    { id: 2, title: 'INAUGURATION_2K25.IMG', url: '/img4.jpeg', desc: 'The grand opening ceremony marking the beginning of the tech showdown.' },
    { id: 3, title: 'CORE_COMMITTEE.IMG', url: '/TEAM BEHIND SUCCESS.jpeg', desc: 'The dedicated minds and organizers driving the success of Technova.' },
    { id: 4, title: 'POSTERNOVA_EXPO.IMG', url: '/posterpresentation.jpeg', desc: 'Brilliant ideas and engineering solutions showcased on the canvas.' },
    { id: 5, title: 'CINE_QUEST.IMG', url: '/cinequest.jpeg', desc: 'Creative visionaries capturing moments and storytelling through reels.' },
    { id: 6, title: 'REGISTRATION_DESK.IMG', url: '/img5 (2).jpeg', desc: 'Excited participants lining up to secure their spots in the arena.' },
];

const Gallery = () => {
    return (
        <section id="gallery" className="container section-wrapper">
            <div className="text-center" style={{ marginBottom: '2.75rem' }}>
                <div className="doom-eyebrow">◈ RECOVERED RECORDS ◈</div>
                <h2
                    style={{
                        marginBottom: '0.75rem',
                        background: 'linear-gradient(180deg, #f5f0e0 0%, #c7bfa4 60%, #34d399 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    THE ARCHIVES
                </h2>
                <p>Decrypted transmissions from previous Technova cycles.</p>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                    gap: '1.75rem',
                }}
            >
                {images.map((img) => (
                    <motion.div
                        key={img.id}
                        className="pixel-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.3 }}
                        style={{ padding: '0.9rem' }}
                    >
                        <div
                            style={{
                                border: '1px solid rgba(52, 211, 153, 0.4)',
                                background: '#030805',
                                marginBottom: '0.9rem',
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '4px',
                            }}
                        >
                            <img src={img.url} alt={img.title} className="gallery-img" style={{ display: 'block' }} />
                        </div>

                        <div style={{ fontFamily: 'var(--font-mono)' }}>
                            <h4
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.92rem',
                                    fontWeight: 700,
                                    color: 'var(--color-accent)',
                                    marginBottom: '0.3rem',
                                    letterSpacing: '0.06em',
                                }}
                            >
                                {img.title}
                            </h4>
                            <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', margin: 0 }}>{img.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
