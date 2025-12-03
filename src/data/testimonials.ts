export interface Testimonial {
    user: string;
    role: string;
    content: string;
    avatar?: string;
}

export const TestimonialData: Testimonial[] = [
    {
        user: "Imade Ize-Iyamu",
        role: "CEO Rookies Montessori Centre",
        content: "Onabule Olamilekan creating and has been managing the website of my company for the over 5 years. His ability to creat and resolve any issues regarding my website is very commendable. He is extremely good at what he does- information technology. I cant say enough about how his knowledge in this field has impacted my business positively. Thanks Olamilekan, Rookies would never have done it without you."
    },
    {
        user: "Osisanwo A.",
        role: "Product Designer",
        content: "As a product designer, I hired Olamilekan O C.E.O Undercast Tech Solutions, to help develop our company's website, trust me they're reliable, flexible and responsive. The job was super good and it always nice doing business 👍."
    },
    {
        user: "Abayomi D.",
        role: "Product Designer",
        content: "Femi is highly skilled and pays attention to details. He advised me to switch to react framework and my website has been fast and seamless ever since. I’ll recommend him all day for a professional and polished design. Kudos Femi 👍."
    },
    {
        user: "Adewale A.",
        role: "",
        content: "He is very respectful and communicative. IT was easy to assign tasks and undertand each other. He work really hard."
    }
];

export const testimonialSection = {
    title: "What Few Clients",
    highlight: "Testified",
    testimonials: TestimonialData,
};