'use client';
import { useEffect } from "react";
import { useLenis } from "@/app/providers/LenisProvider";

export default function BackToTop() {
    const lenis = useLenis();

    const handleClick = () => {
        if (lenis) {
            lenis.scrollTo(0, { duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    useEffect(() => {
        // Optionally, show/hide based on scroll position
        // You can add state here if you want to hide until scrolled down
    }, []);

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-8 right-8 z-50 bg-[#1B998B] text-white p-3 rounded-full shadow-lg hover:bg-[#157a6e] transition-all focus:outline-none cursor-pointer"
            aria-label="Back to top"
        >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-up"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
        </button>
    );
}
