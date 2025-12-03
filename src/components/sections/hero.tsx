'use client';

import { heroData } from "@/data/hero";
import { LocationIcon } from "../icons";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { useEffect, useRef } from "react";
import { Button } from "../button";
import Link from "next/link";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import LightRays from "../LightRays";

export default function Hero() {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            loop: true,
            align: "start",
            dragFree: true,
            skipSnaps: false,
        },
        [
            AutoScroll({
                speed: 0.5,
                playOnInit: true,
                stopOnMouseEnter: true,
                stopOnInteraction: false,
            }),
        ]
    );

    // Refs for GSAP
    const greetingRef = useRef<HTMLHeadingElement>(null);
    const titleRef = useRef<HTMLParagraphElement>(null);
    const locationRef = useRef<HTMLParagraphElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            const greeting = greetingRef.current;
            const title = titleRef.current;
            const location = locationRef.current;
            const image = imageRef.current;

            if (!greeting || !title || !location || !image) return;

            const splitGreeting = new SplitText(greeting, { type: "chars,words" });
            gsap.set(splitGreeting.chars, { opacity: 0, y: 40, rotationX: -90, autoAlpha: 0 });

            gsap.set(image, {
                scale: 0.8,
                opacity: 0,
                clipPath: "inset(0 100% 0 0)", // starts fully clipped from top
            });

            const tl = gsap.timeline({
                defaults: { ease: "power3.out" },
            });

            tl.to(splitGreeting.chars, {
                opacity: 1,
                y: 0,
                rotationX: 0,
                autoAlpha: 1,
                duration: 0.5,
                stagger: 0.04,
                ease: "power3.out",
            })
                // Title
                .fromTo(
                    title,
                    { y: 60, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.9 },
                    "-=0.6"
                )
                // Location
                .fromTo(
                    location,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    "-=0.7"
                )
                // Image reveal
                .to(
                    image,
                    {
                        opacity: 1,
                        scale: 1,
                        clipPath: "inset(0% 0% 0% 0%)",
                        duration: 1.2,
                        ease: "power4.out",
                    },
                    "-=0.6"
                );

            // Skill Icons
            gsap.from(".embla__slide img", {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                delay: 1,
                ease: "back.out(1.4)",
            });
        }, containerRef);

        return () => ctx.revert(); // cleanup
    }, []);

    useEffect(() => {
        if (emblaApi) {
            const autoScroll = emblaApi.plugins()?.autoScroll;
            if (autoScroll) autoScroll.play();
        }
    }, [emblaApi]);

    return (
        <section
            ref={containerRef}
            className="relative hero max-w-5xl mx-auto text-center py-8 pt-24 md:py-28 px-4 space-y-2 md:space-y-8 font-syne"
        >
            <div className="absolute -top-10 inset-0">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#00ffff"
                    raysSpeed={1.5}
                    lightSpread={0.8}
                    rayLength={1.2}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.1}
                    distortion={0.05}
                    className="custom-rays"
                />
            </div>
            {/* Greeting with GSAP SplitText */}
            <h1
                ref={greetingRef}
                className="text-xl md:text-5xl font-extrabold inline-block"
            >
                Hi, I'm {heroData.name} 👋
            </h1>

            {/* Title */}
            <p
                ref={titleRef}
                className="title gradient-text text-md md:text-4xl font-extrabold opacity-0"
            >
                {heroData.title}
            </p>

            {/* Location */}
            <span
                ref={locationRef}
                className="inline-flex items-center gap-3 opacity-0"
            >
                <LocationIcon className="w-3 md:w-5 h-3 md:h-5" />
                <p className="location text-sm md:text-2xl font-extrabold">
                    {heroData.location}
                </p>
            </span>

            {/* Profile Image with reveal */}
            <div className="relative mx-auto w-[150px] md:w-auto">
                <img
                    ref={imageRef}
                    src={heroData.profileImage}
                    alt={heroData.name}
                    className="profile-img mx-auto max-w-[150px] md:max-w-full rounded-full md:rounded-none shadow-2xl opacity-0"
                />
            </div>

            {/* Skills Carousel */}
            <div className="mx-auto max-w-[200px] md:max-w-sm overflow-hidden" ref={emblaRef}>
                <div className="flex">
                    {heroData.skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="embla__slide flex-[0_0_auto] min-w-0 mx-4"
                        >
                            <img
                                src={skill.icon}
                                alt={skill.name}
                                title={skill.name}
                                className="h-6 md:h-10 w-6 md:w-10 object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Buttons */}
            <div className="buttons flex flex-col sm:flex-row justify-center items-center gap-5 mt-10 px-8 sm:px-0">
                {heroData.buttons.map((btn) => (
                    <Button className="w-full sm:w-fit" key={btn.text} variant={btn.type}>
                        <Link href={btn.link}>{btn.text}</Link>
                    </Button>
                ))}
            </div>
        </section>
    );
}