"use client";

import { useEffect, useRef } from "react";

// Soft blurred glow that trails the mouse. Desktop (hover + fine pointer) only.
export default function CursorGlow() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (!el || !mq.matches) return;

        let tx = window.innerWidth / 2;
        let ty = window.innerHeight / 3;
        let x = tx;
        let y = ty;
        let raf = 0;

        const tick = () => {
            const k = reduce.matches ? 1 : 0.12;
            x += (tx - x) * k;
            y += (ty - y) * k;
            el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
        };
        const onMove = (e: MouseEvent) => {
            tx = e.clientX;
            ty = e.clientY;
            el.style.opacity = "1";
            if (!raf) raf = requestAnimationFrame(tick);
        };
        const onLeave = () => {
            el.style.opacity = "0";
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onLeave);
        return () => {
            window.removeEventListener("mousemove", onMove);
            document.documentElement.removeEventListener("mouseleave", onLeave);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden
            className="cursor-glow pointer-events-none fixed left-0 top-0 -z-10 hidden size-[640px] rounded-full opacity-0 transition-opacity duration-500 [@media(hover:hover)_and_(pointer:fine)]:block"
        />
    );
}
