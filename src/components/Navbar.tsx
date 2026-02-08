import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, Youtube } from "lucide-react";
import { useState, useEffect } from "react";
import { SITE_CONFIG } from "../constants/siteConfig";
import { cn, handleThumbnailError } from "../utils/lib";
import { useTheme } from "../context/ThemeContext";

const NAV_LINKS = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Map", href: "#map" },
    { name: "Collab", href: "#collab" },
];

export const Navbar = () => {
    const { theme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("Home");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                isScrolled ? "py-3 px-4 md:px-6" : "py-6 px-6"
            )}
        >
            <div className={cn(
                "max-w-7xl mx-auto flex items-center justify-between px-6 py-3 shadow-2xl transition-all duration-500",
                isScrolled ? "glass rounded-full border border-white/20 dark:border-white/10 dark:bg-black/40" : "bg-transparent"
            )}>
                {/* Logo */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <div className="w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border-2 border-primary ring-2 ring-primary/20 transition-all group-hover:ring-primary/40">
                        <img
                            src={SITE_CONFIG.profilePic}
                            alt={SITE_CONFIG.nickname}
                            className="w-full h-full object-cover"
                            onError={handleThumbnailError}
                        />
                    </div>
                    <span className={cn(
                        "font-black text-xl italic tracking-tighter uppercase transition-colors",
                        isScrolled
                            ? "text-gray-900 dark:text-white"
                            : (theme === 'dark' ? "text-white drop-shadow-md" : "text-gray-900")
                    )}>
                        {SITE_CONFIG.nickname}
                    </span>
                </motion.div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 bg-gray-900/5 dark:bg-white/5 backdrop-blur-md px-8 py-2.5 rounded-full border border-gray-900/10 dark:border-white/5">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setActiveTab(link.name)}
                            className={cn(
                                "relative text-xs font-black uppercase tracking-widest transition-all duration-300",
                                activeTab === link.name
                                    ? "text-primary scale-110"
                                    : isScrolled
                                        ? "text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary"
                                        : (theme === 'dark' ? "text-white/80 hover:text-white" : "text-gray-600 hover:text-primary")
                            )}
                        >
                            {link.name}
                            {activeTab === link.name && (
                                <motion.div
                                    layoutId="activeUnderline"
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                            )}
                        </a>
                    ))}
                </div>

                {/* Right Side Icons */}
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-4 mr-4">
                        <a href={SITE_CONFIG.socials.instagram} target="_blank" className={cn(
                            "transition-all duration-300 hover:scale-125 hover:text-primary",
                            isScrolled
                                ? "text-gray-600 dark:text-gray-400"
                                : (theme === 'dark' ? "text-white" : "text-gray-900")
                        )} rel="noreferrer">
                            <Instagram size={20} />
                        </a>
                        <a href={SITE_CONFIG.socials.youtube} target="_blank" className={cn(
                            "transition-all duration-300 hover:scale-125 hover:text-primary",
                            isScrolled
                                ? "text-gray-600 dark:text-gray-400"
                                : (theme === 'dark' ? "text-white" : "text-gray-900")
                        )} rel="noreferrer">
                            <Youtube size={20} />
                        </a>
                    </div>

                    {/* Mobile Toggle Container */}
                    <div className="flex items-center gap-2">
                        <button
                            className={cn(
                                "md:hidden p-2 rounded-full transition-colors",
                                isScrolled
                                    ? "bg-primary text-white"
                                    : "bg-primary text-white"
                            )}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-50 bg-white dark:bg-gray-900 md:hidden flex flex-col p-8"
                    >
                        <div className="flex justify-between items-center mb-12">
                            <span className="font-black text-2xl italic text-primary uppercase">Menu</span>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-full bg-gray-100 dark:bg-white/10">
                                <X size={32} className="text-gray-900 dark:text-white" />
                            </button>
                        </div>

                        <div className="flex flex-col gap-6">
                            {NAV_LINKS.map((link, idx) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-4xl font-black italic text-gray-900 dark:text-white hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>

                        <div className="mt-auto pt-10 border-t border-gray-100 dark:border-white/10 flex gap-6 justify-center">
                            <a href={SITE_CONFIG.socials.instagram} className="p-4 rounded-full bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white">
                                <Instagram size={28} />
                            </a>
                            <a href={SITE_CONFIG.socials.youtube} className="p-4 rounded-full bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white">
                                <Youtube size={28} />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
