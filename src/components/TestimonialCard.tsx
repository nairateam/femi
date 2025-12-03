import { Testimonial } from "@/data/testimonials";
import { User } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <div className="flex flex-col justify-between rounded-lg border bg-[#0C0D0D] border-[#0066005c] p-5 space-y-4 max-w-[380px] h-full">
            <p className="text-sm">{testimonial.content}</p>

            <div className="flex items-center gap-2 mt-5">
                <span className="rounded-full w-12 h-12 border border-gray-900 flex items-center justify-center overflow-hidden bg-gray-900">
                    {testimonial?.avatar ? <Image src={testimonial.avatar} alt={testimonial.user} width={40} height={40} className="rounded-full object-cover" /> : <User />}
                </span>
                <h3 className="text-lg font-semibold">{testimonial.user}</h3>
            </div>
        </div>
    );
}
