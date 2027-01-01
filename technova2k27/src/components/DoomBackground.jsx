import React from 'react';
import DoomSigil from './DoomSigil';

// Deterministic ember specs to avoid re-randomizing on every render
const EMBERS = [
    { left: '8%', size: 3, dur: '11s', delay: '0s', drift: '18px' },
    { left: '16%', size: 4, dur: '14s', delay: '-3s', drift: '-14px' },
    { left: '25%', size: 2.5, dur: '9.5s', delay: '-6s', drift: '12px' },
    { left: '34%', size: 3.5, dur: '12.5s', delay: '-1.5s', drift: '-20px' },
    { left: '44%', size: 2, dur: '10s', delay: '-5s', drift: '10px' },
    { left: '53%', size: 4, dur: '13s', delay: '-8s', drift: '-16px' },
    { left: '62%', size: 3, dur: '11.5s', delay: '-2s', drift: '22px' },
    { left: '71%', size: 2.5, dur: '10.5s', delay: '-7s', drift: '-12px' },
    { left: '80%', size: 3.5, dur: '13.5s', delay: '-4s', drift: '16px' },
    { left: '90%', size: 3, dur: '12s', delay: '-9s', drift: '-18px' },
    { left: '12%', size: 2, dur: '15s', delay: '-10s', drift: '14px' },
    { left: '76%', size: 2, dur: '16s', delay: '-11s', drift: '-10px' },
];

/**
 * Persistent atmospheric Doomsday backdrop featuring the oversized
 * Doctor Doom sorcery sigil watermark, deep emerald radial fog,
 * subtle metallic grid lines, and rising arcane embers.
 */
const DoomBackground = () => {
    return (
        <div
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
                background:
                    'radial-gradient(circle at 50% 35%, rgba(16, 107, 65, 0.24) 0%, rgba(7, 25, 16, 0.72) 45%, #040806 88%)',
            }}
        >
            {/* Subtle dark geometric grid texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                        'linear-gradient(rgba(52, 211, 153, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 201, 168, 0.025) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            {/* Giant centered Doctor Doom Sorcery Sigil watermark */}
            <div
                className="doom-bg-watermark"
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 'min(92vw, 960px)',
                    height: 'min(92vw, 960px)',
                    transform: 'translate(-50%, -50%)',
                    opacity: 0.16,
                    filter: 'drop-shadow(0 0 60px rgba(16, 185, 129, 0.22))',
                }}
            >
                <DoomSigil variant="watermark" />
            </div>

            {/* Subtle top/bottom vignette for high foreground contrast */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'linear-gradient(180deg, rgba(4, 8, 6, 0.65) 0%, transparent 18%, transparent 82%, rgba(4, 8, 6, 0.85) 100%)',
                }}
            />

            {/* Rising arcane emerald embers */}
            {EMBERS.map((ember, idx) => (
                <span
                    key={idx}
                    className="doom-ember"
                    style={{
                        left: ember.left,
                        width: `${ember.size}px`,
                        height: `${ember.size}px`,
                        animationDuration: ember.dur,
                        animationDelay: ember.delay,
                        '--ember-drift': ember.drift,
                    }}
                />
            ))}
        </div>
    );
};

export default DoomBackground;
