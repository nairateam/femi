"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks, socialLinks } from "@/data/nav";
import { LogoIcon } from "../icons";
import { X, MenuIcon } from 'lucide-react'
import { useLenis } from "@/app/providers/LenisProvider";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const lenis = useLenis();

    const goTo = (selector: string) => {
        lenis?.scrollTo(selector, {
            offset: -80, // adjust if header height
            duration: 1.2,
            easing: (t) => 1 - Math.pow(1 - t, 3), // smooth cubic ease
        });
    };

    useEffect(() => {
        let lastKnownScroll = 0;
        let ticking = false;

        const update = () => {
            setScrolled(lastKnownScroll > 180);
            ticking = false;
        };

        const onScroll = () => {
            lastKnownScroll = window.scrollY;
            if (!ticking) {
                window.requestAnimationFrame(update);
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <>
            <header
                className={`
                    fixed left-0 right-0 z-50 transition-all duration-300 
                    flex items-center justify-between backdrop-blur-md
                    px-4 md:px-6 py-2 md:py-5
                    ${scrolled ? "top-0 rounded-none bg-gradient-bg/60" : "top-5 max-w-7xl mx-auto rounded-full bg-gradient-bg "}
                    animate-headerFadeIn
                `}
            >
                {/* Logo */}
                <Link href="/" className="flex gap-2 items-center font-syne text-lg font-semibold">
                    <LogoIcon className="w-6 h-6" />
                    Oluwafemi Onabule
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden sm:flex gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => goTo(link.href)}
                            className="relative text-md text-neutral-300 hover:text-white transition-colors group cursor-pointer"
                        >
                            {link.title}
                            <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-white transition-all duration-300 group-hover:w-full"></span>
                        </button>
                    ))}
                </nav>

                {/* Desktop Social Icons */}
                <div className="hidden sm:flex gap-5">
                    {socialLinks.map(({ icon: Icon, href }) => (
                        <Link
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="opacity-80 hover:opacity-100 transition"
                        >
                            <Icon className="w-5 h-5" />
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={toggleMenu}
                    className="sm:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300"
                    aria-label="Toggle menu"
                >
                    <MenuIcon className="w-6 h-6" />
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`
                    fixed inset-0 z-100 bg-background/95 backdrop-blur-xl
                    transition-all duration-500 ease-in-out
                    ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
                `}
            >
                {/* Animated Menu Panel */}
                <div
                    className={`
                        fixed inset-y-0 right-0 w-full bg-background/95 backdrop-blur-xl
                        transform transition-transform duration-500 ease-in-out
                        ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
                    `}
                    style={{
                        backgroundImage: "url('/me/oluwafemi.png')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundBlendMode: 'multiply'
                    }}>
                    {/* Header Section */}
                    <div className="flex items-center justify-between p-6 border-b border-border">
                        <Link
                            href="/"
                            className="flex gap-2 items-center font-syne text-lg font-semibold"
                            onClick={closeMenu}
                        >
                            <LogoIcon className="w-6 h-6" />
                            Oluwafemi Onabule
                        </Link>

                        <button
                            onClick={closeMenu}
                            className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300"
                            aria-label="Close menu"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col p-6 space-y-8">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                className={`
                                    text-2xl font-semibold text-foreground hover:text-primary transition-all duration-300
                                    transform transition-transform duration-500 ease-out
                                    ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}
                                `}
                                style={{
                                    transitionDelay: isMenuOpen ? `${index * 100 + 200}ms` : '0ms'
                                }}
                            >
                                {link.title}
                            </Link>
                        ))}
                    </nav>

                    {/* Social Links */}
                    <div className="absolute bottom-8 left-6 right-6">
                        <div className="flex justify-center gap-8 pt-8 border-t border-border">
                            {socialLinks.map(({ icon: Icon, href }, index) => (
                                <Link
                                    key={href}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={closeMenu}
                                    className={`
                                        opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300
                                        transform transition-transform duration-500 ease-out
                                        ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}
                                    `}
                                    style={{
                                        transitionDelay: isMenuOpen ? `${index * 100 + 600}ms` : '0ms'
                                    }}
                                >
                                    <Icon className="w-7 h-7" />
                                </Link>
                            ))}
                        </div>

                        {/* Contact Info */}
                        <div className={`
                            text-center mt-6 text-muted-foreground text-sm
                            transition-all duration-500 ease-out
                            ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
                        `}
                            style={{
                                transitionDelay: isMenuOpen ? '800ms' : '0ms'
                            }}>
                            <p>Let's work together</p>
                            <a
                                href="mailto:hello@example.com"
                                className="text-primary hover:underline mt-2 inline-block"
                            >
                                hello@example.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}