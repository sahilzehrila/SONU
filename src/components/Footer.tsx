import { SITE_CONFIG } from "../constants/siteConfig";
import { Heart, Code, Instagram, Youtube, Mail } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
    return (
        <footer className="py-12 sm:py-20 md:py-24 px-4 sm:px-6 bg-white dark:bg-black transition-colors duration-700 relative overflow-hidden">
            {/* Top Border Gradient */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 mb-16 sm:mb-24">
                    {/* Brand Section */}
                    <div className="lg:col-span-2 space-y-8 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 10 }}
                                className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl"
                            >
                                <img
                                    src={SITE_CONFIG.profilePic}
                                    alt={SITE_CONFIG.nickname}
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                />
                            </motion.div>
                            <span className="font-playfair font-black text-3xl sm:text-5xl md:text-6xl italic bg-gradient-to-br from-gray-900 via-gray-700 to-primary dark:from-white dark:via-gray-300 dark:to-primary bg-clip-text text-transparent tracking-tighter transition-colors">
                                {SITE_CONFIG.nickname}
                            </span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg max-w-md mx-auto md:mx-0 leading-relaxed font-medium">
                            Capturing life's moments through a unique lens. Creating content that inspires and resonates with the global community.
                        </p>
                        <div className="flex justify-center md:justify-start gap-6">
                            {[
                                { icon: Instagram, href: SITE_CONFIG.socials.instagram },
                                { icon: Youtube, href: SITE_CONFIG.socials.youtube },
                                { icon: Mail, href: `mailto:${SITE_CONFIG.email}` }
                            ].map((social, idx) => (
                                <motion.a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-primary hover:text-white transition-all shadow-xl"
                                >
                                    <social.icon size={24} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center md:text-left space-y-8">
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Navigation</h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Services', 'Map', 'Collab'].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        className="text-lg font-bold text-gray-900 dark:text-white hover:text-primary transition-colors italic"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="text-center md:text-left space-y-8">
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Say Hello</h4>
                        <div className="space-y-4">
                            <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-[10px]">Email Address</p>
                            <p className="text-lg font-black text-gray-900 dark:text-white break-all">{SITE_CONFIG.email}</p>
                            <div className="pt-4">
                                <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-[10px]">Based In</p>
                                <p className="text-lg font-black text-gray-900 dark:text-white">{SITE_CONFIG.location}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-gray-100 dark:border-gray-900">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-bold tracking-wide flex items-center gap-2">
                            Made with <Heart size={16} className="text-primary fill-primary animate-pulse" /> in {SITE_CONFIG.location} © {new Date().getFullYear()}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <span className="text-gray-400 dark:text-gray-600 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
                                <Code size={14} /> Crafted by
                            </span>
                            <motion.a
                                href="https://rgbasket.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group px-8 py-3 bg-gradient-to-r from-primary via-pink-500 to-purple-600 text-white rounded-full font-black text-sm shadow-2xl hover:shadow-primary/40 transition-all flex items-center gap-3"
                            >
                                <span className="tracking-widest">RG BASKET TEAM</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </motion.a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
