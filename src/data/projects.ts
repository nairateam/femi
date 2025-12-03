export interface Project {
    id: number;
    title: string;
    image: string;
    category: string;
    description: string;
    stack: string[];
    liveUrl: string;
    codeUrl: string;
    homepage: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Acedboard",
        image: "/work/ace.jpg",
        homepage: '/work/ace-homepage.jpg',
        category: "Featured Project",
        description:
            "Acedboard is a project-management SaaS platform that helps teams plan, track, and deliver work efficiently. I developed the front-end (public-facing) using Next.js and Tailwind CSS, focusing on responsive UI, smooth animations, and seamless user experience.",
        stack: ["NextJs", "Javascript", "Tailwind"],
        liveUrl: "https://acedboard.com",
        codeUrl: "#",
    },
    {
        id: 2,
        title: "The Agric & Culture",
        image: "/work/agric.jpg",
        homepage: '/work/atc-homepage.jpg',
        category: "Featured Project",
        description:
            "Agric & Culture is a Nigerian-born condiments manufacturer supplying mayonnaise, ketchup and seasonings to food service businesses across West Africa and beyond. I developed their corporate web presence with a focus on responsive design, elegant brand-driven visuals and smooth performance.",
        stack: ["Wordpress", "Elementor", "Woocommerce"],
        liveUrl: "https://agricandculture.com/",
        codeUrl: "#",
    },
    {
        id: 3,
        title: "Womenpreneur",
        image: "/work/women.jpg",
        homepage: '/work/womenpreneur-homepage.pdf',
        category: "Featured Project",
        description:
            "A high-impact initiative empowering women-led businesses in Nigeria with training, mentorship and grants. I developed the web experience to help enable smooth applications, highlight winners and showcase program milestones using Next.js and Tailwind CSS.",
        stack: ["NextJs", "Typescript", "Tailwind", "Axios", "Zustand"],
        liveUrl: "https://thewcommunity.com/womenpreneur",
        codeUrl: "#",
    },
    {
        id: 4,
        title: "Bill Send",
        image: "/work/billsend.jpg",
        homepage: "/work/billsend-homepage.pdf",
        category: "Featured Project",
        description:
            "A full-stack invoice generator and bill-sending platform that allows users to create invoices, manage clients, track payments, and send bills directly to recipients. Built as a responsive dashboard with clean UI components, seamless API integrations, and optimized workflows for small business billing.",
        stack: ["Next.js", "TypeScript", "Strapi", "Shadcn UI"],
        liveUrl: "#",
        codeUrl: "#",
    },
    {
        id: 5,
        title: "Ecommerce Platform (Rawcraft Shop)",
        image: "/work/raw.jpg",
        homepage: '/work/rawcraft-homepage.pdf',
        category: "E-commerce",
        description:
            "RAW CRAFT SHOP is an e-commerce platform for handmade African beads and accessories. I handled the full WordPress setup, integrating WooCommerce for product management and secure online payments, ensuring a smooth and responsive shopping experience.",
        stack: ["Wordpress", "Elementor", "Woocommerce", "Flutterwave"],
        liveUrl: "https://rawcraftshop.com",
        codeUrl: "https://github.com/yourusername/ecommerce-platform",
    },
    // Add more projects here...
];
