import About from "@/components/sections/about";
import ContactCTA from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import ProjectsSection from "@/components/sections/projects";
import ExperienceSection from "@/components/sections/experience";
import Image from "next/image";
import BackToTop from "@/components/BackToTop";
import Testimonials from "@/components/sections/testimonials";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="relative flex min-h-screen w-full max-w-7xl flex-col items-center justify-between py-10 px-5 md:px-16">
        <div
          className="hidden md:block absolute top-[-400px] left-[-400px] w-[1238.66px] h-[2162.85px]
                     bg-[linear-gradient(126.06deg,rgba(0,102,0,0.2)_28.93%,rgba(0,0,204,0.2)_117.03%)]
                     border-[2.64px] border-black blur-[429px] rotate-[-38.84deg]
                     pointer-events-none z-[-1]
                     max-w-none max-h-none
                     sm:w-[900px] sm:h-[1200px] sm:blur-[250px]
                     xs:hidden"
        ></div>
        <Hero />
        <About />
        <ExperienceSection />
        <ProjectsSection />
        <Testimonials />
        <ContactCTA />
        <BackToTop />
      </main>
    </div>
  );
}
