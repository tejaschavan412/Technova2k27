import React from 'react';

/**
 * Exact 6-fold symmetric anchors sitting dead-center on the flaming outer rune ring
 * (R = 228 around 300,300) + the sovereign CORE heart.
 */
export const SIGIL_POINTS = [
    { id: 'top', x: 300, y: 72, roman: 'I', angle: -Math.PI / 2 },
    { id: 'top-right', x: 497, y: 186, roman: 'II', angle: -Math.PI / 6 },
    { id: 'bottom-right', x: 497, y: 414, roman: 'III', angle: Math.PI / 6 },
    { id: 'bottom', x: 300, y: 528, roman: 'IV', angle: Math.PI / 2 },
    { id: 'bottom-left', x: 103, y: 414, roman: 'V', angle: (5 * Math.PI) / 6 },
    { id: 'top-left', x: 103, y: 186, roman: 'VI', angle: (-5 * Math.PI) / 6 },
    { id: 'center', x: 300, y: 300, roman: 'CORE', angle: null },
];

// Deterministic radial ticks & arcane rune marks along the outer spell bands
const OUTER_RUNE_TICKS = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const isMid = i % 3 === 0;
    const r1 = isMajor ? 204 : isMid ? 208 : 211;
    const r2 = isMajor ? 221 : 219;
    return {
        key: i,
        x1: 300 + Math.cos(a) * r1,
        y1: 300 + Math.sin(a) * r1,
        x2: 300 + Math.cos(a) * r2,
        y2: 300 + Math.sin(a) * r2,
        major: isMajor,
    };
});

// Ring of tiny blazing energy dots around the outer rim (matches reference edge lights)
const RIM_ORBS = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    return {
        key: i,
        cx: 300 + Math.cos(a) * 238,
        cy: 300 + Math.sin(a) * 238,
        r: i % 3 === 0 ? 3.2 : 2,
    };
});

// Sunburst rays helper for the arcane satellite seals
const SUNBURST_POINTS = (() => {
    const pts = [];
    const total = 16;
    for (let i = 0; i < total * 2; i++) {
        const r = i % 2 === 0 ? 27 : 11;
        const a = (i / (total * 2)) * Math.PI * 2 - Math.PI / 2;
        pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    return pts.join(' ');
})();

// Stylized pseudo-runic arcs/characters distributed around the script band
const RUNE_TEXT =
    '᚛ ᛞᛟᛟᛗ ◈ ᛚᚨᛏᚡᛖᚱᛁᚨ ◈ ᛊᛟᚱᚲᛖᚱᚤ ◈ ᛏᛖᚲᚺᚾᛟᚡᚨ ◈ ᚺᛖᚲᛊ ◈ ᚨᚱᚲᚨᚾᛖ ◈ ᚹᛁᛚᛚ ◈ ᛊᛁᚷᛁᛚ ';

/**
 * Luminous, flaming emerald sorcery sigil fusing Doctor Doom's angular crest
 * with an intricate, projected magical spell circle of living green plasma fire.
 */
const DoomSigil = ({
    activePointId = null,
    variant = 'interactive',
    className = '',
    style = {},
}) => {
    const isWatermark = variant === 'watermark';
    const uid = isWatermark ? 'wm' : 'main';
    const activePoint = SIGIL_POINTS.find((p) => p.id === activePointId);

    // Equilateral hexagram triangle geometry inside R=186
    const triUp = '300,114 461,393 139,393';
    const triDown = '300,486 461,207 139,207';

    // Core Doctor Doom angular geometric heart lattice fused cleanly inside center
    const doomHeart = (
        <>
            <polygon points="300,218 372,258 372,342 300,382 228,342 228,258" />
            <line x1="300" y1="202" x2="300" y2="398" />
            <line x1="214" y1="300" x2="386" y2="300" />
            <line x1="228" y1="258" x2="372" y2="342" />
            <line x1="372" y1="258" x2="228" y2="342" />
            <polygon points="300,248 344,300 300,352 256,300" />
            <polyline points="274,234 300,202 326,234" />
            <polyline points="274,366 300,398 326,366" />
        </>
    );

    // 3 satellite arcane seal circles tucked harmoniously inside the hexagram wedges
    // (mirrors the sunburst, geometric star, and cross-matrix seals in the user's reference!)
    const satelliteSeals = [
        { cx: 300, cy: 170, type: 'sun' },
        { cx: 412, cy: 365, type: 'star' },
        { cx: 188, cy: 365, type: 'cross' },
    ];

    return (
        <svg
            viewBox="0 0 600 600"
            className={`doom-sigil-svg ${className}`}
            style={{
                width: '100%',
                height: '100%',
                overflow: 'visible',
                mixBlendMode: isWatermark ? 'screen' : 'normal',
                ...style,
            }}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                {/* Radial projected light pool (translucent so Latveria shows right through) */}
                <radialGradient id={`spellPool-${uid}`} cx="50%" cy="50%" r="52%">
                    <stop offset="0%" stopColor="#34ffa0" stopOpacity={isWatermark ? '0.16' : '0.26'} />
                    <stop offset="38%" stopColor="#00e676" stopOpacity={isWatermark ? '0.11' : '0.18'} />
                    <stop offset="76%" stopColor="#058c4d" stopOpacity={isWatermark ? '0.07' : '0.12'} />
                    <stop offset="93%" stopColor="#00ff8c" stopOpacity={isWatermark ? '0.14' : '0.28'} />
                    <stop offset="100%" stopColor="#00381e" stopOpacity="0" />
                </radialGradient>

                {/* Bright plasma ring gradient */}
                <linearGradient id={`spellBeam-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d8ffee" />
                    <stop offset="30%" stopColor="#4dffb2" />
                    <stop offset="65%" stopColor="#00e676" />
                    <stop offset="100%" stopColor="#b9ffdf" />
                </linearGradient>

                {/* Soft neon bloom filter */}
                <filter id={`neonGlow-${uid}`} x="-35%" y="-35%" width="170%" height="170%">
                    <feGaussianBlur stdDeviation="4.5" result="blur1" />
                    <feGaussianBlur stdDeviation="11" result="blur2" />
                    <feMerge>
                        <feMergeNode in="blur2" />
                        <feMergeNode in="blur1" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>

                {/* Hot white-emerald core beam glow */}
                <filter id={`hotBeam-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3" result="b1" />
                    <feGaussianBlur stdDeviation="8" result="b2" />
                    <feMerge>
                        <feMergeNode in="b2" />
                        <feMergeNode in="b1" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>

                {/* Live animated emerald plasma / flame turbulence around outer rim */}
                {!isWatermark && (
                    <filter id={`flameHalo-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.028 0.055"
                            numOctaves="3"
                            seed="7"
                            result="noise"
                        >
                            <animate
                                attributeName="baseFrequency"
                                dur="7s"
                                values="0.024 0.052;0.036 0.068;0.024 0.052"
                                repeatCount="indefinite"
                            />
                        </feTurbulence>
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale="18"
                            xChannelSelector="R"
                            yChannelSelector="G"
                            result="displaced"
                        />
                        <feGaussianBlur in="displaced" stdDeviation="6" result="fblur" />
                        <feMerge>
                            <feMergeNode in="fblur" />
                            <feMergeNode in="displaced" />
                        </feMerge>
                    </filter>
                )}

                {/* Circular path for ancient runic script band */}
                <path
                    id={`runePathOuter-${uid}`}
                    d="M 300,300 m -192,0 a 192,192 0 1,1 384,0 a 192,192 0 1,1 -384,0"
                />
            </defs>

            {/* Translucent green energy disk illuminating the air */}
            <circle cx="300" cy="300" r="262" fill={`url(#spellPool-${uid})`} />

            {/* Live flickering emerald flame rim halo (interactive only) */}
            {!isWatermark && (
                <g filter={`url(#flameHalo-${uid})`} opacity="0.68">
                    <circle
                        cx="300"
                        cy="300"
                        r="230"
                        fill="none"
                        stroke="#00ff8c"
                        strokeWidth="14"
                    />
                    <circle
                        cx="300"
                        cy="300"
                        r="226"
                        fill="none"
                        stroke="#a7ffd8"
                        strokeWidth="4"
                    />
                </g>
            )}

            {/* Rotating Outer Spell Band: rune ticks + dotted rim lights */}
            <g
                className={isWatermark ? '' : 'doom-spin-slow'}
                style={{ transformOrigin: '300px 300px' }}
                filter={isWatermark ? undefined : `url(#neonGlow-${uid})`}
            >
                <circle
                    cx="300"
                    cy="300"
                    r="228"
                    fill="none"
                    stroke={`url(#spellBeam-${uid})`}
                    strokeWidth={isWatermark ? '2.5' : '3.5'}
                />
                <circle
                    cx="300"
                    cy="300"
                    r="242"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.2"
                    strokeDasharray="3 10"
                    opacity="0.72"
                />
                <circle
                    cx="300"
                    cy="300"
                    r="204"
                    fill="none"
                    stroke="#6ee7b7"
                    strokeWidth="1.6"
                    opacity="0.9"
                />

                {/* Outer solar light pips */}
                {RIM_ORBS.map((orb) => (
                    <circle
                        key={orb.key}
                        cx={orb.cx}
                        cy={orb.cy}
                        r={orb.r}
                        fill="#e6fff5"
                        opacity={orb.r > 2.5 ? '0.95' : '0.68'}
                    />
                ))}

                {/* 72 radial clockwork rune ticks */}
                {OUTER_RUNE_TICKS.map((tk) => (
                    <line
                        key={tk.key}
                        x1={tk.x1}
                        y1={tk.y1}
                        x2={tk.x2}
                        y2={tk.y2}
                        stroke={tk.major ? '#ecfdf5' : '#4dffb2'}
                        strokeWidth={tk.major ? '2.1' : '1.1'}
                        opacity={tk.major ? '0.95' : '0.62'}
                    />
                ))}
            </g>

            {/* Counter-rotating runic inscription band */}
            <g
                className={isWatermark ? '' : 'doom-spin-reverse'}
                style={{ transformOrigin: '300px 300px' }}
            >
                <text
                    fill="#9effd3"
                    fontSize="11.5"
                    fontFamily="var(--font-mono)"
                    letterSpacing="4.6"
                    opacity={isWatermark ? '0.65' : '0.92'}
                >
                    <textPath href={`#runePathOuter-${uid}`} startOffset="0%">
                        {RUNE_TEXT}
                    </textPath>
                </text>
            </g>

            {/* Primary glowing double circle + 6-pointed sacred hexagram star */}
            <g
                fill="none"
                stroke={`url(#spellBeam-${uid})`}
                filter={isWatermark ? undefined : `url(#neonGlow-${uid})`}
            >
                <circle cx="300" cy="300" r="184" strokeWidth="2.4" opacity="0.9" />
                <circle cx="300" cy="300" r="176" strokeWidth="1" strokeDasharray="8 6" opacity="0.65" />

                {/* Six-pointed sorcery star (double equilateral triangles) */}
                <polygon points={triUp} strokeWidth="2.8" strokeLinejoin="round" opacity="0.96" />
                <polygon points={triDown} strokeWidth="2.8" strokeLinejoin="round" opacity="0.96" />

                {/* Crisp thin inner core echo for projected hologram depth */}
                <polygon points={triUp} stroke="#ecfdf5" strokeWidth="0.9" opacity="0.9" />
                <polygon points={triDown} stroke="#ecfdf5" strokeWidth="0.9" opacity="0.9" />
            </g>

            {/* Three Intricate Satellite Arcane Seals (sunburst, star, cross-matrix) */}
            {satelliteSeals.map((seal, idx) => (
                <g
                    key={idx}
                    transform={`translate(${seal.cx}, ${seal.cy})`}
                    filter={isWatermark ? undefined : `url(#neonGlow-${uid})`}
                    opacity={isWatermark ? '0.55' : '0.92'}
                >
                    <circle r="33" fill="rgba(0, 60, 32, 0.25)" stroke="#6ee7b7" strokeWidth="1.8" />
                    <circle r="28" fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="3 4" />
                    {seal.type === 'sun' && (
                        <>
                            <polygon points={SUNBURST_POINTS} fill="rgba(110, 255, 190, 0.35)" stroke="#d8ffee" strokeWidth="1" />
                            <circle r="6" fill="#ecfdf5" />
                        </>
                    )}
                    {seal.type === 'star' && (
                        <>
                            <polygon points="0,-24 21,12 -21,12" fill="none" stroke="#d8ffee" strokeWidth="1.4" />
                            <polygon points="0,24 21,-12 -21,-12" fill="none" stroke="#d8ffee" strokeWidth="1.4" />
                            <circle r="7" fill="rgba(52, 211, 153, 0.45)" stroke="#ecfdf5" strokeWidth="1.2" />
                        </>
                    )}
                    {seal.type === 'cross' && (
                        <>
                            <rect x="-18" y="-5" width="36" height="10" fill="rgba(52, 211, 153, 0.3)" stroke="#d8ffee" strokeWidth="1.2" />
                            <rect x="-5" y="-18" width="10" height="36" fill="rgba(52, 211, 153, 0.3)" stroke="#d8ffee" strokeWidth="1.2" />
                            <rect x="-8" y="-8" width="16" height="16" fill="rgba(2, 30, 16, 0.6)" stroke="#ecfdf5" strokeWidth="1.3" />
                        </>
                    )}
                </g>
            ))}

            {/* Iconic Doctor Doom Angular Core Heart (pulsing emerald neon) */}
            <g
                fill="none"
                filter={isWatermark ? undefined : `url(#hotBeam-${uid})`}
                className={isWatermark ? '' : 'doom-core-breathe'}
                style={{ transformOrigin: '300px 300px' }}
            >
                <g stroke="#00e676" strokeWidth="5.5" strokeLinejoin="miter" opacity="0.55">
                    {doomHeart}
                </g>
                <g stroke="#e6fff5" strokeWidth="2" strokeLinejoin="miter" opacity="0.98">
                    {doomHeart}
                </g>
            </g>

            {/* Radial energy conduits from CORE out to all 6 event vertices */}
            {!isWatermark && (
                <g opacity="0.45">
                    {SIGIL_POINTS.filter((p) => p.id !== 'center').map((pt, idx) => (
                        <line
                            key={`conduit-${pt.id}`}
                            x1="300"
                            y1="300"
                            x2={pt.x}
                            y2={pt.y}
                            stroke="#4dffb2"
                            strokeWidth="1.6"
                            strokeDasharray="6 32"
                            strokeLinecap="round"
                            className="doom-energy-flow"
                            style={{ animationDelay: `${idx * -0.45}s` }}
                        />
                    ))}
                </g>
            )}

            {/* Active node blazing plasma surge beam */}
            {!isWatermark && activePoint && activePoint.id !== 'center' && (
                <g filter={`url(#hotBeam-${uid})`}>
                    <line
                        x1="300"
                        y1="300"
                        x2={activePoint.x}
                        y2={activePoint.y}
                        stroke="#00ff8c"
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity="0.85"
                    />
                    <line
                        x1="300"
                        y1="300"
                        x2={activePoint.x}
                        y2={activePoint.y}
                        stroke="#f0fff8"
                        strokeWidth="2.2"
                        strokeDasharray="18 22"
                        strokeLinecap="round"
                        className="doom-energy-flow"
                    />
                </g>
            )}
        </svg>
    );
};

export default DoomSigil;
