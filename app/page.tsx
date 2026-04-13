"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, HeartPulse, Stethoscope, Mail } from "lucide-react";

export default function Home() {

    const titleRef = useRef<HTMLSpanElement>(null);
    const [timeLeft, setTimeLeft] = useState<{ [key: string]: number }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (titleRef.current) {
                const rect = titleRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                titleRef.current.style.setProperty('--mouse-x', `${x}px`);
                titleRef.current.style.setProperty('--mouse-y', `${y}px`);
            }
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
        const targetDate = new Date("2026-05-15T00:00:00");

        const timer = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    return (
        <main className="min-h-screen bg-cream-500 text-bronze-900 font-sans selection:bg-champagne-300 selection:text-bronze-900 overflow-hidden relative">
            {/* Background Map & Interactive Spotlight */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/world-map-bg.png"
                        alt="World Map Background"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

            </div>

            {/* Soft Overlay Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-bronze-100/30 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-champagne-100/40 rounded-full blur-[120px]" />
            </div>

            {/* Navbar (Sticky) */}
            <nav className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-4 flex justify-between items-center max-w-7xl mx-auto backdrop-blur-md bg-cream-500/90 rounded-b-3xl border-b border-bronze-900/10 shadow-md transition-all duration-300">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-4 shrink-0"
                >
                    <div className="relative w-10 h-10 md:w-12 md:h-12">
                        <Image src="/logo.png" alt="HealthQuest Links Logo" fill className="object-contain" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="font-serif text-lg md:text-2xl font-bold tracking-tight text-bronze-900">HealthQuest</span>
                        <span className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-black text-bronze-600">Links</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex items-center gap-3 md:gap-8 text-sm font-medium text-bronze-900 ml-auto"
                >
                    {/* Mobile Only: Email Icon + Label */}
                    <a href="mailto:info@healthquestlinks.com" className="md:hidden flex items-center gap-1.5 px-3 py-2 rounded-full bg-bronze-900 text-white hover:bg-bronze-800 transition-all text-[10px] font-bold uppercase tracking-wider shadow-lg">
                        <Mail size={12} />
                        <span>Email</span>
                    </a>
                    {/* Desktop Only: Full Email */}
                    <a href="mailto:info@healthquestlinks.com" className="hidden md:flex hover:text-bronze-600 transition-all items-center gap-3 group">
                        <div className="w-9 h-9 rounded-full bg-bronze-50 flex items-center justify-center text-bronze-700 group-hover:bg-bronze-700 group-hover:text-white transition-all shadow-sm">
                            <Mail size={16} />
                        </div>
                        <span className="text-sm font-semibold tracking-tight">info@healthquestlinks.com</span>
                    </a>
                </motion.div>
            </nav>

            {/* Hero Section */}
            <section id="hero" className="relative z-10 lg:min-h-[90vh] flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl mx-auto space-y-10"
                >
                    <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 border border-white/60 backdrop-blur-md shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-bronze-500 animate-pulse" />
                        <span className="text-xs uppercase tracking-widest font-semibold text-bronze-700">Coming Spring 2026</span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="flex flex-col items-center justify-center text-center drop-shadow-sm cursor-default"
                    >
                        <span
                            className="font-sans text-xs md:text-sm text-bronze-500 mb-6 font-medium tracking-[0.4em] uppercase"
                        >
                            The Premier Access to
                        </span>
                        <span
                            ref={titleRef}
                            className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium tracking-wide leading-tight bg-clip-text text-transparent transition-transform duration-500 hover:scale-[1.01]"
                            style={{
                                backgroundImage: `radial-gradient(circle 500px at var(--mouse-x, 50%) var(--mouse-y, 50%), #d4af37 0%, #965200 100%)`,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                filter: "drop-shadow(0 4px 10px rgba(181, 99, 0, 0.05))"
                            }}
                        >
                            Global Medical<br />Excellence
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="font-sans text-lg md:text-xl text-bronze-800/80 max-w-2xl mx-auto leading-relaxed"
                    >
                        Experience a new era of medical tourism. Curated listings, global excellence, and a seamless journey to wellness.
                    </motion.p>

                    {/* Countdown */}
                    <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4 md:gap-8 py-8">
                        {Object.entries(timeLeft).map(([unit, value]) => (
                            <div key={unit} className="flex flex-col items-center">
                                <div className="w-16 md:w-20 h-20 md:h-24 rounded-2xl bg-white/40 backdrop-blur-lg border border-white/50 shadow-lg flex items-center justify-center mb-2 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
                                    <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="font-serif text-3xl md:text-4xl text-bronze-900">{value.toString().padStart(2, '0')}</span>
                                </div>
                                <span className="text-xs font-medium uppercase tracking-wider text-bronze-700/70">{unit}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* CTA */}
                    <motion.div variants={fadeInUp} className="flex justify-center w-full">
                        <motion.a
                            href="https://forms.gle/bACayz8esYuX1nDF7"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-12 py-6 rounded-full bg-gradient-to-r from-bronze-700 to-bronze-800 hover:from-bronze-600 hover:to-bronze-700 text-white font-semibold text-lg shadow-2xl hover:shadow-bronze-700/40 transition-all flex items-center gap-3 group relative overflow-hidden"
                        >
                            <span className="relative z-10">Pre Listing Directory</span>
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform relative z-10" />
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </motion.a>
                    </motion.div>
                </motion.div>
            </section>

            {/* Value Props */}
            <section className="relative z-10 px-6 py-24 bg-white/50 backdrop-blur-sm border-t border-bronze-900/5">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Globe, title: "Global Network", desc: "Access to 500+ accredited top-tier hospitals across 30 countries." },
                        { icon: ShieldCheck, title: "Verified Excellence", desc: "Every listing is rigorously vetted for safety, quality, and outcomes." },
                        { icon: Stethoscope, title: "Specialist Care", desc: "Direct connections to world-renowned surgeons and therapists." }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="flex flex-col items-center text-center space-y-6 p-8 rounded-3xl bg-white/40 hover:bg-white/80 border border-white/60 hover:border-champagne-300 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-cream-500 border border-champagne-300 flex items-center justify-center text-bronze-700 group-hover:bg-bronze-700 group-hover:text-white transition-all duration-300 shadow-md group-hover:rotate-6">
                                <feature.icon size={32} />
                            </div>
                            <div>
                                <h3 className="font-serif text-2xl text-bronze-900 mb-2">{feature.title}</h3>
                                <p className="text-bronze-800/70 leading-relaxed font-light text-sm">{feature.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 py-12 text-center bg-bronze-900 text-cream-500/60">
                <div className="flex items-center justify-center gap-2 mb-8 opacity-80">
                    <span className="font-serif text-xl text-cream-500">HealthQuest Links</span>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-8 text-sm tracking-wide text-cream-500/80">
                    <a href="mailto:info@healthquestlinks.com" className="hover:text-champagne-500 transition-colors">
                        info@healthquestlinks.com
                    </a>
                </div>
                <p className="text-xs opacity-40">© 2026 HealthQuest Links. All rights reserved.</p>
            </footer>
        </main>
    );
}
