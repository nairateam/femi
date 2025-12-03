"use client";

import { useState, useRef, useEffect } from "react";
import { experiences } from "@/data/experience";
import SectionHeading from "../heading";
import Image from "next/image";
import { gsap } from 'gsap';

export default function ExperienceSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const bulletsRef = useRef<HTMLDivElement[]>([]);
    const rowRefs = useRef<HTMLDivElement[]>([]);
    const highlightRef = useRef<HTMLDivElement | null>(null);
    const capRef = useRef<HTMLDivElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [bulletTops, setBulletTops] = useState<number[]>([]);

    const toggle = (i: number) => {
        setOpenIndex((prev) => (prev === i ? null : i));
    };

    useEffect(() => {
        // position bullets overlay to align with row centers
        const updatePositions = () => {
            const container = containerRef.current;
            if (!container) return;
            const containerRect = container.getBoundingClientRect();
            const tops: number[] = [];
            rowRefs.current.forEach((row, i) => {
                if (!row) {
                    tops[i] = 0;
                    return;
                }
                const r = row.getBoundingClientRect();
                const top = r.top - containerRect.top + r.height / 2 - 20; // center bullet (approx half bullet height)
                tops[i] = Math.max(8, top);
            });
            setBulletTops(tops);
        };

        updatePositions();
        const onResize = () => {
            // debounce
            clearTimeout((onResize as any).__t);
            (onResize as any).__t = setTimeout(updatePositions, 120);
        };
        window.addEventListener('resize', onResize);
        // also observe mutations: when openIndex changes heights
        const ro = new ResizeObserver(updatePositions);
        if (containerRef.current) ro.observe(containerRef.current);
        rowRefs.current.forEach(r => r && ro.observe(r));
        // animate bullets and highlight line when openIndex changes
        const bullets = bulletsRef.current;

        bullets.forEach((el, i) => {
            if (!el) return;
            if (i === openIndex) {
                gsap.to(el, { scale: 1.15, boxShadow: '0 8px 24px rgba(27,153,139,0.18)', duration: 0.35, ease: 'power2.out' });
                const inner = el.querySelector('.number-inner') as HTMLElement | null;
                if (inner) gsap.to(inner, { background: 'linear-gradient(135deg, rgba(27,153,139,0.15), rgba(0,0,204,0.15))', duration: 0.35 });
            } else {
                gsap.to(el, { scale: 1, boxShadow: 'none', duration: 0.35, ease: 'power2.out' });
                const inner = el.querySelector('.number-inner') as HTMLElement | null;
                if (inner) gsap.to(inner, { background: 'transparent', duration: 0.35 });
            }
        });

        // move highlight bar
        const hl = highlightRef.current;
        if (hl && containerRef.current) {
            if (openIndex === null) {
                gsap.to(hl, { height: 0, duration: 0.35, ease: 'power2.out' });
                if (capRef.current) gsap.to(capRef.current, { y: 0, duration: 0.35, ease: 'power2.out' });
            } else {
                const bulletsArr = bulletsRef.current;
                const rowsArr = rowRefs.current;
                const target = (openIndex !== null && bulletsArr[openIndex]) ? bulletsArr[openIndex] : (openIndex !== null ? rowsArr[openIndex] : null);
                if (target) {
                    const containerRect = containerRef.current.getBoundingClientRect();
                    const targetRect = target.getBoundingClientRect();
                    const top = targetRect.top - containerRect.top + targetRect.height / 2 - 6; // center
                    gsap.to(hl, { height: top + 6, duration: 0.45, ease: 'power2.out' });
                    // animate cap down to the current highlight end (visual progress head)
                    if (capRef.current) {
                        gsap.to(capRef.current, { y: top + 6, duration: 0.45, ease: 'power2.out' });
                        gsap.fromTo(capRef.current, { scale: 0.9 }, { scale: 1, duration: 0.28, ease: 'elastic.out(1, 0.6)' });
                    }
                }
            }
        }

        // ensure positions update when content expands/collapses
        // cleanup
        return () => {
            window.removeEventListener('resize', onResize);
            try { ro.disconnect(); } catch (e) { /* noop */ }
        };
    }, [openIndex]);

    return (
        <section id="experiences" className="max-w-7xl py-12 w-full">
            <SectionHeading title="Work" highlight="Experience" />
            <div className="mt-8">
                <div className="flex flex-col gap-6">
                    {experiences.map((exp, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div key={exp.company + exp.role} className="flex items-start gap-6">
                                {/* Glass number badge replaces logo */}
                                <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-full border border-white/8 bg-white/5 backdrop-blur-sm mr-4">
                                    <span className="text-lg font-mono text-white drop-shadow-lg">{String(idx + 1).padStart(2, '0')}</span>
                                </div>
                                {/* right: card */}
                                <div className="flex-1">
                                    <div
                                        className={`relative overflow-hidden rounded-xl border border-[#006600]/80 transition-all duration-300 ${isOpen ? 'rounded-xl border' : ''}`}
                                    >
                                        <div className="absolute inset-0 bg-linear-to-r from-[#006600]/5 to-[#0000CC]/5 backdrop-blur-[8.17px] -z-10"></div>
                                        <div
                                            className="flex items-center gap-4 p-4 md:p-8 cursor-pointer"
                                            role="button"
                                            tabIndex={0}
                                            onClick={() => toggle(idx)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    toggle(idx);
                                                }
                                            }}
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <div className="text-white font-bold text-sm md:text-base">{exp.role}</div>
                                                        <div className="text-[#1B998B] font-semibold text-sm md:text-base">{exp.company}</div>
                                                    </div>
                                                    <div className="text-gray-400 text-xs md:text-sm font-mono">{exp.duration}</div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Expandable content */}
                                        <div
                                            className="px-4 md:px-8 overflow-hidden bg-[#071012]"
                                            style={{
                                                maxHeight: isOpen ? 400 : 0,
                                                transition: 'max-height 400ms ease',
                                            }}
                                            aria-hidden={!isOpen}
                                        >
                                            <div className={`pb-4 md:pb-6 text-gray-300 text-sm md:text-base`}>
                                                {exp.details ? (
                                                    <p>{exp.details}</p>
                                                ) : (
                                                    <p className="text-gray-500">No additional details provided.</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
