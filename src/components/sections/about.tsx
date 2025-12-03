import { aboutData } from "@/data/about";
import SectionHeading from "../heading";

export default function About() {
    return (
        <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 font-syne">
            <div>
                <SectionHeading
                    title={aboutData.title.split(/\s+/)[0]}
                    highlight={aboutData.title.split(/\s+/)[1] ?? ""}
                    className="my-4"
                />
                <p className="text-sm md:text-base leading-loose">{aboutData.description}</p>
                <ul className="flex flex-wrap items-center gap-3 mt-8">
                    {aboutData.technologies.map((tech) => (
                        <li key={tech} className="p-2 px-3 rounded-full bg-[#1B998B]/20 text-[#1B998B]">{tech}</li>
                    ))}
                </ul>
            </div>
            <div>
                <img src="/me/work-icons.svg" alt="Oluwafemi Onabule" className="rounded-lg shadow-lg mx-auto" />
            </div>
        </section>
    );
}
