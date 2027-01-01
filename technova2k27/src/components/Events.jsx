import React, { useState, useEffect } from 'react';
import Button from './Button';
import DoomSigil, { SIGIL_POINTS } from './DoomSigil';
import DoomFlameCanvas from './DoomFlameCanvas';
import { motion, AnimatePresence } from 'framer-motion';
import RegistrationModal from './RegistrationModal';
import RulesModal from './RulesModal';
import ClosedMessageModal from './ClosedMessageModal';
import { eventDetails } from './commonData';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';

const eventsList = [
    { id: 1, pointId: 'top', title: 'Tech Recruitment', shortLabel: 'Recruitment', level: 75, icon: '💼', color: '#34d399', tagline: 'Aptitude, surprise trial & mock interview.' },
    { id: 3, pointId: 'top-right', title: 'Graphinova', shortLabel: 'Graphinova', level: 60, icon: '📊', color: '#38bdf8', tagline: 'First-year precision drafting gauntlet.' },
    { id: 5, pointId: 'bottom-right', title: 'Posternova', shortLabel: 'Posternova', level: 88, icon: '🎨', color: '#f472b6', tagline: 'Craft & present bold engineering concepts.' },
    { id: 4, pointId: 'bottom', title: 'Paper Innovations', shortLabel: 'Paper Innov.', level: 90, icon: '📝', color: '#10b981', tagline: 'Research pitches for the next era.' },
    { id: 6, pointId: 'bottom-left', title: 'Quizomania', shortLabel: 'Quizomania', level: 60, icon: '🧠', color: '#fbbf24', tagline: 'High-stakes tech & aptitude showdown.' },
    { id: 7, pointId: 'top-left', title: 'Cine Quest', shortLabel: 'Cine Quest', level: 80, icon: '🎬', color: '#fb7185', tagline: 'Storytelling forged through cinema reels.' },
    { id: 2, pointId: 'center', title: 'Tech Fusion', shortLabel: 'Tech Fusion', level: 85, icon: '🧬', color: '#a78bfa', tagline: 'Flagship 2-hour team engineering challenge.' },
];

const pointById = Object.fromEntries(SIGIL_POINTS.map((p) => [p.id, p]));

const EventCard = ({ event, onRegister, onRules, registrationOpen = true, roman }) => {
    return (
        <motion.div
            className="pixel-card"
            style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
            variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div>
                    <div
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            letterSpacing: '0.16em',
                            color: 'var(--color-accent)',
                            marginBottom: '0.25rem',
                        }}
                    >
                        NODE {roman} {roman === 'CORE' ? '• NEXUS' : ''}
                    </div>
                    <h3 style={{ fontSize: '1.05rem', margin: 0, color: 'var(--color-text-main)' }}>{event.title}</h3>
                </div>
                <span style={{ fontSize: '1.6rem', filter: 'drop-shadow(0 0 8px rgba(52,211,153,0.4))' }}>{event.icon}</span>
            </div>

            <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--color-text-muted)' }}>{event.tagline}</p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)' }}>
                <span>THREAT LEVEL</span>
                <span>{event.level}%</span>
            </div>

            <div
                style={{
                    height: '8px',
                    border: '1px solid rgba(212, 201, 168, 0.35)',
                    backgroundColor: 'rgba(3, 12, 8, 0.9)',
                    borderRadius: '999px',
                    overflow: 'hidden',
                }}
            >
                <motion.div
                    style={{
                        height: '100%',
                        background: `linear-gradient(90deg, #065f46, ${event.color})`,
                        boxShadow: `0 0 12px ${event.color}`,
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${event.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                />
            </div>

            <div style={{ marginTop: '0.35rem', display: 'flex', gap: '0.6rem' }}>
                <Button
                    fullWidth
                    variant={registrationOpen ? 'primary' : 'outline'}
                    onClick={onRegister}
                >
                    {registrationOpen ? 'Register' : 'Full'}
                </Button>
                <Button fullWidth variant="outline" onClick={onRules}>
                    Rules
                </Button>
            </div>
        </motion.div>
    );
};

const Events = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [selectedRuleEvent, setSelectedRuleEvent] = useState(null);
    const [showClosedModal, setShowClosedModal] = useState(false);
    const [eventsConfig, setEventsConfig] = useState({});
    const [activeEventId, setActiveEventId] = useState(2); // Default spotlight: Tech Fusion (Core)
    const [hoveredEventId, setHoveredEventId] = useState(null);
    const [viewMode, setViewMode] = useState('sigil'); // 'sigil' | 'grid'

    useEffect(() => {
        if (!db) {
            return;
        }
        const unsubscribe = onSnapshot(
            doc(db, 'settings', 'eventsConfig'),
            (docSnap) => {
                if (docSnap.exists()) {
                    setEventsConfig(docSnap.data());
                } else {
                    setEventsConfig({});
                }
            },
            (err) => {
                console.error('Error fetching events config:', err);
            }
        );
        return () => unsubscribe();
    }, []);

    const handleRegister = (event) => {
        const isRegistrationOpen = eventsConfig[event.title] !== false;
        if (isRegistrationOpen) {
            setSelectedEvent(event);
        } else {
            setShowClosedModal(true);
        }
    };

    const handleCloseModal = () => {
        setSelectedEvent(null);
    };

    const focusedEvent =
        eventsList.find((ev) => ev.id === (hoveredEventId ?? activeEventId)) || eventsList[eventsList.length - 1];
    const focusedPoint = pointById[focusedEvent.pointId];
    const focusedDetails = eventDetails[focusedEvent.title];
    const focusedOpen = eventsConfig[focusedEvent.title] !== false;

    return (
        <section id="events" className="container section-wrapper">
            {/* Section Header */}
            <div className="text-center" style={{ marginBottom: '2.25rem' }}>
                <div className="doom-eyebrow">◈ THE SANCTUM OF TRIALS ◈</div>
                <h2
                    style={{
                        marginBottom: '0.75rem',
                        background: 'linear-gradient(180deg, #f5f0e0 0%, #c7bfa4 55%, #34d399 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    CHOOSE YOUR TRIAL
                </h2>
                <p style={{ maxWidth: '620px', margin: '0 auto 1.5rem' }}>
                    Every vertex of Doom&apos;s sorcery sigil binds one trial. Select any node on the seal to inspect its dossier and enter the arena.
                </p>

                {/* View toggle */}
                <div
                    style={{
                        display: 'inline-flex',
                        padding: '4px',
                        borderRadius: '6px',
                        border: '1px solid rgba(212, 201, 168, 0.35)',
                        background: 'rgba(5, 14, 10, 0.85)',
                        gap: '4px',
                    }}
                >
                    {[
                        { id: 'sigil', label: '◈ Sigil View' },
                        { id: 'grid', label: '▦ All Events' },
                    ].map((tab) => {
                        const active = viewMode === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setViewMode(tab.id)}
                                style={{
                                    padding: '0.45rem 1rem',
                                    borderRadius: '4px',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.74rem',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    background: active ? 'linear-gradient(135deg, #0d6e41, #064427)' : 'transparent',
                                    color: active ? '#f0ead6' : 'var(--color-text-muted)',
                                    border: active ? '1px solid #34d399' : '1px solid transparent',
                                    boxShadow: active ? '0 0 14px rgba(16, 185, 129, 0.35)' : 'none',
                                    transition: 'all 0.2s ease',
                                }}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {viewMode === 'sigil' ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                    {/* Interactive Flaming Doom Sorcery Symbol Stage */}
                    <div className="doom-sanctum-stage">
                        {/* Live additive emerald fire & swirling sparks VFX */}
                        <DoomFlameCanvas activeAngle={focusedPoint.angle} />

                        {/* Glowing animated projected spell circle */}
                        <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 2 }}>
                            <DoomSigil activePointId={focusedEvent.pointId} variant="interactive" />
                        </div>

                        {/* 7 Event Nodes pinned directly on every vertex of the symbol */}
                        {eventsList.map((event) => {
                            const pt = pointById[event.pointId];
                            const isCore = pt.id === 'center';
                            const isSelected = focusedEvent.id === event.id;
                            const isOpen = eventsConfig[event.title] !== false;

                            return (
                                <button
                                    key={event.id}
                                    type="button"
                                    className={`doom-sigil-node ${isSelected ? 'is-active' : ''}`}
                                    style={{
                                        left: `${(pt.x / 600) * 100}%`,
                                        top: `${(pt.y / 600) * 100}%`,
                                    }}
                                    onClick={() => {
                                        setActiveEventId(event.id);
                                        document.getElementById('doom-dossier')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                    }}
                                    onMouseEnter={() => setHoveredEventId(event.id)}
                                    onMouseLeave={() => setHoveredEventId(null)}
                                    onFocus={() => setHoveredEventId(event.id)}
                                    onBlur={() => setHoveredEventId(null)}
                                    aria-label={`Select ${event.title} (Node ${pt.roman})`}
                                >
                                    <span className={`doom-node-medallion ${isCore ? 'is-core' : ''}`}>
                                        {/* Status dot */}
                                        <span
                                            title={isOpen ? 'Registration Open' : 'Full'}
                                            style={{
                                                position: 'absolute',
                                                top: isCore ? '6px' : '3px',
                                                right: isCore ? '6px' : '3px',
                                                width: isCore ? '11px' : '9px',
                                                height: isCore ? '11px' : '9px',
                                                borderRadius: '50%',
                                                backgroundColor: isOpen ? '#34d399' : '#ef4444',
                                                border: '1.5px solid #040a07',
                                                boxShadow: isOpen ? '0 0 8px #34d399' : '0 0 8px #ef4444',
                                            }}
                                        />

                                        {/* Pulse halo when active */}
                                        {isSelected && (
                                            <motion.span
                                                layoutId="doomNodeHalo"
                                                style={{
                                                    position: 'absolute',
                                                    inset: '-7px',
                                                    borderRadius: '50%',
                                                    border: '1.5px solid #6ee7b7',
                                                    boxShadow: '0 0 22px rgba(52, 211, 153, 0.7)',
                                                    pointerEvents: 'none',
                                                }}
                                                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                                            />
                                        )}

                                        <span
                                            style={{
                                                fontSize: isCore ? 'clamp(1.6rem, 3.2vw, 2.35rem)' : 'clamp(1.25rem, 2.4vw, 1.85rem)',
                                                lineHeight: 1,
                                                filter: isSelected
                                                    ? 'drop-shadow(0 0 10px rgba(110, 231, 183, 0.9))'
                                                    : 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.8))',
                                            }}
                                        >
                                            {event.icon}
                                        </span>
                                    </span>

                                    <span className="doom-node-label">
                                        <span style={{ color: 'var(--color-primary-bright)', fontFamily: 'var(--font-mono)' }}>
                                            {pt.roman}
                                        </span>
                                        <span>{event.title}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Trial Dossier Card directly below the sigil */}
                    <div id="doom-dossier" style={{ width: '100%', maxWidth: '880px' }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={focusedEvent.id}
                                className="pixel-card"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.22 }}
                                style={{
                                    padding: 'clamp(1.25rem, 3vw, 2rem)',
                                    borderColor: 'rgba(52, 211, 153, 0.55)',
                                    boxShadow: '0 14px 40px rgba(0,0,0,0.75), 0 0 26px rgba(16,185,129,0.22)',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: '1.25rem',
                                    }}
                                >
                                    <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                flexWrap: 'wrap',
                                                gap: '0.6rem',
                                                marginBottom: '0.6rem',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.7rem',
                                                    letterSpacing: '0.16em',
                                                    color: 'var(--color-accent)',
                                                    padding: '0.2rem 0.6rem',
                                                    border: '1px solid rgba(212, 201, 168, 0.4)',
                                                    background: 'rgba(212, 201, 168, 0.08)',
                                                }}
                                            >
                                                SIGIL POINT {focusedPoint.roman}
                                                {focusedPoint.id === 'center' ? ' • CORE NEXUS' : ''}
                                            </span>
                                            <span
                                                style={{
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.7rem',
                                                    letterSpacing: '0.12em',
                                                    padding: '0.2rem 0.6rem',
                                                    border: `1px solid ${focusedOpen ? 'rgba(52, 211, 153, 0.6)' : 'rgba(239, 68, 68, 0.6)'}`,
                                                    color: focusedOpen ? '#6ee7b7' : '#fca5a5',
                                                    background: focusedOpen ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
                                                }}
                                            >
                                                {focusedOpen ? '● OPEN' : '● FULL'}
                                            </span>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.5rem' }}>
                                            <span style={{ fontSize: '2.2rem', lineHeight: 1 }}>{focusedEvent.icon}</span>
                                            <h3 style={{ fontSize: 'clamp(1.2rem, 2.8vw, 1.75rem)', margin: 0, color: '#f5f0e0' }}>
                                                {focusedEvent.title}
                                            </h3>
                                        </div>

                                        <p style={{ marginBottom: '0.9rem', fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>
                                            {focusedEvent.tagline}
                                        </p>

                                        {/* Difficulty / Intensity bar */}
                                        <div style={{ maxWidth: '380px', marginBottom: '0.9rem' }}>
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.7rem',
                                                    color: 'var(--color-accent)',
                                                    marginBottom: '0.3rem',
                                                }}
                                            >
                                                <span>TRIAL INTENSITY</span>
                                                <span>{focusedEvent.level}%</span>
                                            </div>
                                            <div
                                                style={{
                                                    height: '8px',
                                                    border: '1px solid rgba(212, 201, 168, 0.35)',
                                                    background: 'rgba(3, 12, 8, 0.9)',
                                                    borderRadius: '999px',
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                <motion.div
                                                    key={`bar-${focusedEvent.id}`}
                                                    style={{
                                                        height: '100%',
                                                        background: `linear-gradient(90deg, #059669, ${focusedEvent.color})`,
                                                        boxShadow: `0 0 12px ${focusedEvent.color}`,
                                                    }}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${focusedEvent.level}%` }}
                                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                                />
                                            </div>
                                        </div>

                                        {focusedDetails && (
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    flexWrap: 'wrap',
                                                    gap: '1rem',
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.76rem',
                                                    color: 'var(--color-text-muted)',
                                                }}
                                            >
                                                <span>
                                                    <strong style={{ color: 'var(--color-accent)' }}>FEE:</strong> {focusedDetails.feeStr}
                                                </span>
                                                <span>
                                                    <strong style={{ color: 'var(--color-accent)' }}>LEAD:</strong> {focusedDetails.contactName}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Primary Actions */}
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '0.75rem',
                                            minWidth: '185px',
                                            flex: '0 1 200px',
                                        }}
                                    >
                                        <Button
                                            fullWidth
                                            variant={focusedOpen ? 'primary' : 'outline'}
                                            onClick={() => handleRegister(focusedEvent)}
                                        >
                                            {focusedOpen ? 'Register Now' : 'Slots Full'}
                                        </Button>
                                        <Button fullWidth variant="outline" onClick={() => setSelectedRuleEvent(focusedEvent)}>
                                            View Rules
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Quick Jump Strip for all 7 sigil nodes */}
                        <div
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                marginTop: '1.1rem',
                            }}
                        >
                            {eventsList.map((ev) => {
                                const pt = pointById[ev.pointId];
                                const active = activeEventId === ev.id;
                                return (
                                    <button
                                        key={`chip-${ev.id}`}
                                        onClick={() => setActiveEventId(ev.id)}
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                            padding: '0.4rem 0.78rem',
                                            borderRadius: '999px',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.72rem',
                                            background: active ? 'rgba(16, 185, 129, 0.22)' : 'rgba(6, 18, 12, 0.85)',
                                            border: active ? '1px solid #34d399' : '1px solid rgba(184, 178, 160, 0.28)',
                                            color: active ? '#6ee7b7' : 'var(--color-text-muted)',
                                            transition: 'all 0.2s ease',
                                        }}
                                    >
                                        <span style={{ color: 'var(--color-accent)' }}>{pt.roman}</span>
                                        <span>{ev.icon}</span>
                                        <span>{ev.shortLabel}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ) : (
                <motion.div
                    className="md:grid-cols-2"
                    style={{ gap: '1.5rem', display: 'grid' }}
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.08 },
                        },
                    }}
                >
                    {eventsList.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            roman={pointById[event.pointId].roman}
                            onRegister={() => handleRegister(event)}
                            onRules={() => setSelectedRuleEvent(event)}
                            registrationOpen={eventsConfig[event.title] !== false}
                        />
                    ))}
                </motion.div>
            )}

            <RegistrationModal isOpen={!!selectedEvent} onClose={handleCloseModal} event={selectedEvent} />

            <RulesModal isOpen={!!selectedRuleEvent} onClose={() => setSelectedRuleEvent(null)} event={selectedRuleEvent} />

            <ClosedMessageModal isOpen={showClosedModal} onClose={() => setShowClosedModal(false)} />
        </section>
    );
};

export default Events;
