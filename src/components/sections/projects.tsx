'use client';

import Image from "next/image";
import { useState } from "react";
import { projects, Project } from "@/data/projects";
import SectionHeading from "../heading";
import { Button } from "../button";
import { GitBranchIcon, Link2 } from "lucide-react";
import Modal from "../modal";

export default function ProjectsSection() {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalImg, setModalImg] = useState<string | null>(null);
    return (
        <section id="projects" className="max-w-7xl mt-8 md:mt-0 md:py-12">
            <SectionHeading title="Selected Projects" highlight="I've Deployed" />

            <div className="py-5 md:py-20 space-y-8 md:space-y-10">
                {projects.map((project: Project, index: number) => {
                    const isOdd = index % 2 === 1;
                    const itemClass = `relative w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 
                        border border-[#006600] rounded-xl p-5 md:p-12
                        ${isOdd ? "md:flex-row-reverse" : ""}`

                    return (
                        <div key={project.id} className={itemClass}>

                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#006600]/5 to-[#0000CC]/5 backdrop-blur-[8.17px] -z-10"></div>

                            <div className="relative group rounded-xl overflow-hidden w-full sm:w-4/5 md:w-1/2 max-w-[600px] md:min-h-[350px] mx-auto md:mx-0 aspect-video">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                {/* Overlay for homepage preview */}
                                <div
                                    className="absolute inset-0 flex items-end justify-center cursor-pointer"
                                    onClick={() => { setModalOpen(true); setModalImg(project.homepage); }}
                                >
                                    {/* Animate homepage preview image scrolling from bottom to top on hover */}
                                    <div
                                        className="w-full h-full overflow-hidden"
                                        style={{ position: 'relative' }}
                                    >
                                        <img
                                            src={project.homepage}
                                            alt="Homepage Preview"
                                            className="project-preview-scroll w-full object-cover rounded-lg"
                                            style={{ minHeight: 180, position: 'absolute', left: 0, bottom: 0, maxHeight: '100%' }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 px-2 md:px-0">
                                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-gray-300 mb-4 text-sm sm:text-base">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs sm:text-sm rounded-full bg-[#1B998B]/20 text-[#1B998B]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="max-w-lg flex flex-col sm:flex-row gap-3 mt-5 w-full">
                                    <Button variant='gradient' fullWidth>
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 text-sm"
                                        >
                                            <Link2 />
                                            Visit Website
                                        </a>
                                    </Button>
                                    <Button variant="outline" fullWidth>
                                        <a
                                            href={project.codeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 text-sm"
                                        >
                                            <GitBranchIcon />
                                            View Source Code
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {/* Modal for fullscreen homepage preview */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
                {modalImg && (
                    <img
                        src={modalImg}
                        alt="Homepage Fullscreen Preview"
                        className="w-full max-w-[95vw] h-auto max-h-[80vh] object-contain rounded-lg shadow-lg"
                    />
                )}
            </Modal>
        </section>
    );
}
