"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function DirectoryBtn() {
    return (
        <motion.a
            href="https://forms.gle/4jPhbPxbB5C5gV5N6"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className="group relative flex items-center justify-between w-full p-1 bg-emerald rounded-full overflow-hidden transition-all duration-500 shadow-2xl shadow-emerald-900/20"
        >
            <div className="flex items-center gap-6 pl-8 pr-2 py-4">
                <span className="font-sans text-[11px] uppercase tracking-[0.3em] font-black text-cream opacity-60">
                    Concierge Access
                </span>
                <span className="font-serif text-2xl text-cream tracking-tight leading-none group-hover:text-champagne transition-colors duration-500">
                    Join Directory
                </span>
            </div>

            <div className="flex items-center justify-center h-16 w-16 bg-cream rounded-full group-hover:bg-champagne transition-colors duration-500">
                <ArrowUpRight className="w-6 h-6 text-emerald group-hover:rotate-45 transition-transform" />
            </div>
        </motion.a>
    );
}
