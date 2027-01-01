import React from 'react';
import Hero from '../components/Hero';
import Events from '../components/Events';
import Gallery from '../components/Gallery';
import Terminal from '../components/Terminal';

const Home = () => {
    return (
        <main>
            <Hero />

            <div className="doom-divider" />

            <Events />

            <div className="doom-divider" />

            <Gallery />

            <div className="doom-divider" />

            <Terminal />

            {/* Doomsday Footer */}
            <footer
                style={{
                    textAlign: 'center',
                    padding: 'clamp(1.75rem, 5vw, 2.75rem) 1rem',
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(0.7rem, 1.8vw, 0.82rem)',
                    letterSpacing: '0.16em',
                    borderTop: '1px solid rgba(212, 201, 168, 0.28)',
                    background: 'rgba(3, 8, 5, 0.9)',
                    color: 'var(--color-accent)',
                    marginTop: '3.5rem',
                }}
            >
                <p style={{ color: 'var(--color-accent)', margin: 0 }}>
                    © 2027 TECHNOVA // DOOMSDAY EDITION. ALL TRIALS BOUND BY THE SIGIL.
                </p>
            </footer>
        </main>
    );
};

export default Home;
