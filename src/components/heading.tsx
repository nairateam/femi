"use client";

import React from "react";

interface SectionHeadingProps {
    title: string;
    highlight?: string;
    className?: string;
}

export default function SectionHeading({ title, highlight, className = "" }: SectionHeadingProps) {
    // Split title and highlighted part
    const [main, rest] = highlight
        ? title.split(highlight)
        : [title, ""];

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {/* Left vertical bar */}
            <div className="w-1 self-stretch bg-[#006600] rounded-sm" />

            {/* Text */}
            <h2 className="text-2xl sm:text-5xl font-extrabold font-syne tracking-tight text-white">
                {main}
                {main && highlight && !main.endsWith(" ") && " "}
                {highlight && (
                    <span className="gradient-text">
                        {highlight}
                    </span>
                )}
                {highlight && rest && !rest.startsWith(" ") && " "}
                {rest}
            </h2>
        </div>
    );
}
