"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";

type LenisContextValue = Lenis | null;
const LenisContext = createContext<LenisContextValue>(null);

export const useLenis = () => useContext(LenisContext);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
    const [lenis, setLenis] = useState<Lenis | null>(null);

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 1.2,
            smooth: true,
            wheelMultiplier: 1,
        });

        setLenis(lenisInstance);

        const raf = (time: number) => {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        return () => {
            lenisInstance.destroy();
        };
    }, []);

    return (
        <LenisContext.Provider value={lenis}>
            {children}
        </LenisContext.Provider>
    );
}
