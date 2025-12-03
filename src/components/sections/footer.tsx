import Image from "next/image";
import { footerSection } from "@/data/footer";
import Link from "next/link";
import { Mail, PhoneCall } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-[#006600] py-8 mt-5 w-full px-5 md:px-16">
            <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-12 max-w-7xl mx-auto">
                <div className="flex flex-col gap-3">
                    <Link href={`tel:${footerSection.phone}`} className="flex gap-2 text-gray-300 hover:text-white transition-colors">
                        <PhoneCall className="w-5 h-5" /> {footerSection.phone}
                    </Link>
                    <Link href={`mailto:${footerSection.email}`} className="flex gap-2 text-gray-300 hover:text-white transition-colors">
                        <Mail className="w-5 h-5" /> {footerSection.email}
                    </Link>
                </div>
                <div>
                    <p className="text-gray-500 text-sm mt-4">{footerSection.copyright}</p>
                </div>
            </div>
        </footer>
    );
}
