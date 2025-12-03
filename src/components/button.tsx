"use client";

import React from "react";
import clsx from "clsx";
import Link from "next/link";

type Variant = "solid" | "outline" | "gradient";
type Size = "sm" | "md" | "lg";

type ButtonBaseProps = {
    variant?: Variant; // type of button
    fullWidth?: boolean; // stretches to full width
    className?: string; // extra custom classes
    size?: Size; // small, medium, large
    children?: React.ReactNode;
};

type AnchorButtonProps = ButtonBaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type RegularButtonProps = ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonProps = AnchorButtonProps | RegularButtonProps;

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = "solid",
    fullWidth = false,
    className,
    size = "md",
    href,
    ...props
}) => {
    const baseClasses = "inline-flex items-center justify-center font-semibold transition-all duration-300 text-center";

    const sizeClasses = clsx({
        "px-3 py-1 text-sm rounded-md": size === "sm",
        "px-6 py-3 text-base rounded-full": size === "md",
        "px-8 py-4 text-lg rounded-full": size === "lg",
    });

    const variantClasses = clsx({
        "bg-gray-800 hover:bg-[#0066002a] text-white": variant === "solid",
        "bg-[linear-gradient(126.06deg,_#006600_28.93%,_#0000CC_117.03%)] hover:bg-[#0066002a] text-white":
            variant === "gradient",
        "border border-[#006600] text-white hover:bg-[#0066002a]":
            variant === "outline",
    });

    const widthClasses = fullWidth ? "w-full" : "inline-block";

    const classes = clsx(baseClasses, sizeClasses, variantClasses, widthClasses, className);

    // treat mailto/tel and absolute http(s) as external
    const isExternal = typeof href === "string" && /^(https?:\/\/|mailto:|tel:)/.test(href);

    if (href) {
        const anchorProps = props as React.AnchorHTMLAttributes<HTMLAnchorElement>;
        if (isExternal && !anchorProps.target) {
            anchorProps.target = "_blank";
            anchorProps.rel = "noopener noreferrer";
        }

        return (
            <Link href={href} className={classes} {...anchorProps}>
                {children}
            </Link>
        );
    }

    return (
        <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
            {children}
        </button>
    );
};
