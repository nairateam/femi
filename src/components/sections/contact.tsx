import Image from "next/image";
import { contactSection } from "@/data/contact";
import SectionHeading from "../heading";
import Link from "next/dist/client/link";
import { Button } from "../button";

export default function ContactCTA() {
    return (
        <section id="contact" className="max-w-7xl md:py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="">
                <SectionHeading title={contactSection.title} highlight={contactSection.subtitle} className="mb-6" />

                <p className="text-gray-300 mb-6 leading-relaxed">
                    {contactSection.description}
                </p>

                <Button variant="gradient" size="md" href={contactSection.buttonLink} className="mb-4">
                    {contactSection.buttonText}
                </Button>
            </div>

            <div className="flex justify-center md:justify-end">
                <Image
                    src={contactSection.image}
                    alt={contactSection.subtitle}
                    width={400}
                    height={400}
                    className="object-contain"
                />
            </div>
        </section>
    );
}
