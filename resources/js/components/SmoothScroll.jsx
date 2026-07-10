import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ resetKey }) {
    const lenisRef = useRef(null);

    useEffect(() => {
        const lenis = new Lenis({
            anchors: {
                offset: -80,
                duration: 1.05,
            },
            autoRaf: true,
            lerp: 0.08,
            smoothWheel: true,
            touchMultiplier: 1.1,
            wheelMultiplier: 0.9,
        });

        lenisRef.current = lenis;
        lenis.on('scroll', () => ScrollTrigger.update());

        return () => {
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (!resetKey || !lenisRef.current) return;

        requestAnimationFrame(() => {
            lenisRef.current?.scrollTo(0, {
                immediate: true,
                force: true,
            });
            ScrollTrigger.refresh();
        });
    }, [resetKey]);

    return null;
}
