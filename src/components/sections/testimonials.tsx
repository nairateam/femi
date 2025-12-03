'use client'
import { aboutData } from "@/data/about";
import SectionHeading from "../heading";
import { Testimonial, TestimonialData, testimonialSection } from "@/data/testimonials";
import TestimonialCard from "../TestimonialCard";
import { LogoLoop } from "../LogoLoop";

export default function Testimonials() {
    return (
        <section id="about" className="w-full py-8 mb-8 md:mb-20 font-syne">
            <SectionHeading
                title={testimonialSection.title}
                highlight={testimonialSection.highlight}
                className="my-5 mb-8"
            />
            <div className="space-y-5">
                <LogoLoop
                    logos={testimonialSection.testimonials.map((testimonial, i) => ({
                        node: <TestimonialCard testimonial={testimonial} key={i} />,
                    }))}
                    speed={30}
                    direction="left"
                    gap={20}
                    hoverSpeed={0}
                    fadeOut
                    fadeOutColor="#0C0D0D"
                    ariaLabel="Testimonials"
                />
                <LogoLoop
                    logos={[...testimonialSection.testimonials].reverse().map((testimonial, i) => ({
                        node: <TestimonialCard testimonial={testimonial} key={i} />,
                    }))}
                    speed={30}
                    direction="right"
                    gap={20}
                    hoverSpeed={0}
                    fadeOut
                    fadeOutColor="#0C0D0D"
                    ariaLabel="Testimonials"
                />
            </div>
        </section>
    );
}
