export interface Skill {
    name: string;
    icon: string;
}

export type ButtonType = 'outline' | 'gradient';

export interface Button {
    text: string;
    link: string;
    type: ButtonType;
}

export interface HeroData {
    name: string;
    title: string;
    location: string;
    profileImage: string;
    skills: Skill[];
    buttons: Button[];
}

export const heroData: HeroData = {
    name: "Oluwafemi Onabule",
    title: "Front-End Developer",
    location: "Lagos, Nigeria",
    profileImage: "/oluwafemi.png",
    skills: [
        { name: "HTML", icon: "/tools/html.svg" },
        { name: "JavaScript", icon: "/tools/js.svg" },
        { name: "React", icon: "/tools/react.svg" },
        { name: "CSS", icon: "/tools/css.svg" },
        { name: "TypeScript", icon: "/tools/ts.svg" },
        { name: "VSCode", icon: "/tools/vs-code.svg" },
        { name: "HTM", icon: "/tools/html.svg" },
        { name: "JavaScrip", icon: "/tools/js.svg" },
        { name: "Reac", icon: "/tools/react.svg" },
        { name: "CS", icon: "/tools/css.svg" },
        { name: "TypeScrip", icon: "/tools/ts.svg" },
        { name: "VSCod", icon: "/tools/vs-code.svg" },
        { name: "HT", icon: "/tools/html.svg" },
        { name: "JavaScri", icon: "/tools/js.svg" },
        { name: "Rea", icon: "/tools/react.svg" },
        { name: "C", icon: "/tools/css.svg" },
        { name: "TypeScri", icon: "/tools/ts.svg" },
        { name: "VSCo", icon: "/tools/vs-code.svg" },
    ],
    buttons: [
        { text: "View Resume", link: "/resume.pdf", type: "outline" },
        { text: "Contact me", link: "/contact", type: "gradient" },
    ],
};
