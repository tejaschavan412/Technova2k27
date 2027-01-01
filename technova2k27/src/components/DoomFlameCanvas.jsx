import React, { useEffect, useRef } from 'react';

/**
 * Lightweight, additive-blended HTML5 canvas VFX that renders live
 * flickering emerald sorcery flames and rising plasma sparks orbiting
 * the perimeter of the Doom sigil ring.
 */
const DoomFlameCanvas = ({ activeAngle = null, className = '' }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Respect reduced motion preference
        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let animId = null;
        let width = 0;
        let height = 0;
        let dpr = 1;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);

        // Particle pool for flaming rim wisps + flying embers
        const SPARK_COUNT = 88;
        const FLAME_COUNT = 54;

        const makeSpark = (angleSeed) => ({
            angle: angleSeed !== undefined ? angleSeed : Math.random() * Math.PI * 2,
            radialOffset: (Math.random() - 0.35) * 0.04,
            speedAngle: (Math.random() * 0.008 + 0.003) * (Math.random() > 0.2 ? 1 : -1),
            speedOut: Math.random() * 0.0014 + 0.0005,
            life: Math.random(),
            decay: Math.random() * 0.009 + 0.0045,
            size: Math.random() * 2.4 + 0.9,
            wobble: Math.random() * Math.PI * 2,
            hueShift: Math.random(),
        });

        const makeFlame = (i) => ({
            angle: (i / FLAME_COUNT) * Math.PI * 2,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 2.4 + 1.4,
            len: Math.random() * 0.065 + 0.032,
            width: Math.random() * 0.042 + 0.024,
        });

        const sparks = Array.from({ length: SPARK_COUNT }, () => makeSpark());
        const flames = Array.from({ length: FLAME_COUNT }, (_, i) => makeFlame(i));

        let t = 0;

        const drawFrame = () => {
            if (!width || !height) {
                if (!prefersReduced) animId = requestAnimationFrame(drawFrame);
                return;
            }

            t += 0.025;
            ctx.clearRect(0, 0, width, height);

            const cx = width * 0.5;
            const cy = height * 0.5;
            // Matches outer glowing rim in 600x600 viewBox (r = 228 / 600 = 0.38)
            const ringR = Math.min(width, height) * 0.38;

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';

            // 1. Soft breathing volumetric aura glow around the entire ring
            const pulse = 0.9 + Math.sin(t * 2.1) * 0.08;
            const aura = ctx.createRadialGradient(cx, cy, ringR * 0.82, cx, cy, ringR * 1.24);
            aura.addColorStop(0, 'rgba(0, 255, 136, 0)');
            aura.addColorStop(0.45, `rgba(16, 215, 125, ${(0.22 * pulse).toFixed(3)})`);
            aura.addColorStop(0.68, `rgba(5, 150, 85, ${(0.12 * pulse).toFixed(3)})`);
            aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(cx, cy, ringR * 1.24, 0, Math.PI * 2);
            ctx.fill();

            // 2. Flickering emerald flame tongues licking off the outer rim
            for (let i = 0; i < flames.length; i++) {
                const f = flames[i];
                const a = f.angle + Math.sin(t * 0.35 + f.phase) * 0.04;
                const flick = 0.65 + 0.35 * Math.sin(t * f.speed + f.phase);
                const flameLen = ringR * f.len * flick * (1 + (activeAngle !== null ? 0.35 * Math.max(0, Math.cos(a - activeAngle)) : 0));
                const flameW = ringR * f.width;

                const px = cx + Math.cos(a) * ringR;
                const py = cy + Math.sin(a) * ringR;
                const tipX = cx + Math.cos(a + Math.sin(t * 1.8 + f.phase) * 0.05) * (ringR + flameLen);
                const tipY = cy + Math.sin(a + Math.sin(t * 1.8 + f.phase) * 0.05) * (ringR + flameLen);

                const fg = ctx.createLinearGradient(px, py, tipX, tipY);
                fg.addColorStop(0, `rgba(210, 255, 232, ${(0.34 * flick).toFixed(3)})`);
                fg.addColorStop(0.32, `rgba(26, 245, 145, ${(0.26 * flick).toFixed(3)})`);
                fg.addColorStop(0.72, `rgba(5, 165, 95, ${(0.12 * flick).toFixed(3)})`);
                fg.addColorStop(1, 'rgba(0, 90, 50, 0)');

                ctx.strokeStyle = fg;
                ctx.lineWidth = flameW;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(tipX, tipY);
                ctx.stroke();
            }

            // 3. Swirling hot sparks & embers flying off the spell ring
            for (let i = 0; i < sparks.length; i++) {
                const s = sparks[i];
                if (!prefersReduced) {
                    s.angle += s.speedAngle;
                    s.radialOffset += s.speedOut;
                    s.life -= s.decay;
                    s.wobble += 0.09;
                }

                if (s.life <= 0) {
                    Object.assign(sparks[i], makeSpark());
                    continue;
                }

                const r = ringR * (1 + s.radialOffset) + Math.sin(s.wobble) * 3;
                const sx = cx + Math.cos(s.angle) * r;
                const sy = cy + Math.sin(s.angle) * r;
                const alpha = Math.sin(s.life * Math.PI) * 0.9;

                const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, s.size * 3.2);
                if (s.hueShift > 0.65) {
                    sg.addColorStop(0, `rgba(240, 255, 248, ${alpha.toFixed(3)})`);
                    sg.addColorStop(0.4, `rgba(110, 255, 190, ${(alpha * 0.75).toFixed(3)})`);
                } else {
                    sg.addColorStop(0, `rgba(167, 255, 215, ${alpha.toFixed(3)})`);
                    sg.addColorStop(0.45, `rgba(16, 225, 132, ${(alpha * 0.7).toFixed(3)})`);
                }
                sg.addColorStop(1, 'rgba(0, 120, 65, 0)');

                ctx.fillStyle = sg;
                ctx.beginPath();
                ctx.arc(sx, sy, s.size * 3.2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();

            if (!prefersReduced) {
                animId = requestAnimationFrame(drawFrame);
            }
        };

        drawFrame();

        return () => {
            if (animId) cancelAnimationFrame(animId);
            ro.disconnect();
        };
    }, [activeAngle]);

    return (
        <canvas
            ref={canvasRef}
            className={`doom-flame-canvas ${className}`}
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: '-10%',
                width: '120%',
                height: '120%',
                pointerEvents: 'none',
                zIndex: 1,
            }}
        />
    );
};

export default DoomFlameCanvas;
