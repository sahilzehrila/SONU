import { motion } from "framer-motion";
import { useState } from "react";
import ReactPlayer from "react-player";
import { SITE_CONFIG } from "../constants/siteConfig";
import { ChevronDown, Sparkles, Heart } from "lucide-react";
import { VideoModal } from "./VideoModal";
import { useTheme } from "../context/ThemeContext";

export const Hero = () => {
    const { theme } = useTheme();
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

    // Floating sparkles animation
    const floatingSparkles = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2
    }));

    return (
        <section id="home" className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-white dark:bg-black transition-colors duration-700">
            {/* Video Background */}
            <div className="absolute inset-0 z-0 scale-110 pointer-events-none">
                {/* Dark/Light Video Overlay */}
                <div className={`absolute inset-0 z-10 transition-colors duration-700 ${theme === 'dark'
                        ? 'bg-gradient-to-b from-black/80 via-black/40 to-black/90'
                        : 'bg-gradient-to-b from-white/90 via-white/40 to-white'
                    }`} />

                <div className={`w-full h-full transition-opacity duration-700 ${theme === 'dark' ? 'opacity-40' : 'opacity-20'
                    }`}>
                    <ReactPlayer
                        url={`https://www.youtube.com/watch?v=${SITE_CONFIG.heroVideoId}`}
                        playing
                        loop
                        muted
                        width="100%"
                        height="100%"
                        className="object-cover"
                        config={{
                            youtube: {
                                // @ts-ignore
                                playerVars: {
                                    controls: 0,
                                    showinfo: 0,
                                    modestbranding: 1,
                                    rel: 0,
                                    iv_load_policy: 3,
                                },
                            },
                        }}
                    />
                </div>
            </div>

            {/* Elegant Gradient Blobs - Visible mainly in Dark Mode */}
            <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none opacity-50 dark:opacity-100">
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, -50, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                    className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/20 via-pink-500/20 to-transparent rounded-full blur-3xl"
                />
            </div>

            {/* Floating Sparkles */}
            <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                {floatingSparkles.map((sparkle) => (
                    <motion.div
                        key={sparkle.id}
                        initial={{
                            left: `${sparkle.x}%`,
                            top: `${sparkle.y}%`,
                            opacity: 0,
                            scale: 0
                        }}
                        animate={{
                            y: [-20, -40, -20],
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                        }}
                        transition={{
                            duration: sparkle.duration,
                            repeat: Infinity,
                            delay: sparkle.delay,
                            ease: "easeInOut"
                        }}
                        className="absolute"
                    >
                        <Sparkles className="w-4 h-4 text-primary/40" />
                    </motion.div>
                ))}
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 sm:px-6 w-full max-w-6xl py-16 sm:py-20">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6 sm:mb-8"
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-primary/10 dark:bg-white/5 backdrop-blur-xl border border-primary/20 dark:border-white/10 shadow-2xl mb-6 sm:mb-8"
                    >
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary fill-primary animate-pulse" />
                        <span className="text-xs sm:text-sm font-black tracking-[0.25em] uppercase text-primary dark:text-white">
                            {SITE_CONFIG.role}
                        </span>
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary fill-primary animate-pulse" />
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-6 sm:mb-8 leading-[0.9] tracking-tight"
                    >
                        {SITE_CONFIG.name.split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.15, duration: 0.8 }}
                                className="inline-block mx-2 sm:mx-4"
                            >
                                <span className={i === 1
                                    ? "font-playfair italic bg-gradient-to-br from-primary via-pink-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm"
                                    : "text-gray-900 dark:text-white drop-shadow-sm"
                                }>
                                    {word}
                                </span>
                                {i === 0 && <br className="sm:hidden" />}
                                {i < SITE_CONFIG.name.split(" ").length - 1 && " "}
                            </motion.span>
                        ))}
                    </motion.h1>
                </motion.div>

                {/* Bio */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="text-sm sm:text-base md:text-lg lg:text-xl font-medium max-w-4xl mx-auto mb-10 sm:mb-14 text-gray-600 dark:text-white/80 leading-relaxed px-2 sm:px-4"
                >
                    {SITE_CONFIG.bio}
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 px-2"
                >
                    <motion.a
                        href="#collab"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('collab')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative w-full sm:w-auto overflow-hidden bg-primary text-white px-10 sm:px-12 md:px-14 py-4 sm:py-5 rounded-full font-black flex items-center justify-center gap-3 shadow-2xl transition-all"
                    >
                        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                        Let's Collaborate
                    </motion.a>

                    <motion.a
                        href="#about"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:w-auto bg-gray-50 dark:bg-white/5 backdrop-blur-xl border-2 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-900 dark:text-white px-10 sm:px-12 md:px-14 py-4 sm:py-5 rounded-full font-bold transition-all duration-300 flex items-center justify-center shadow-xl text-sm sm:text-base"
                    >
                        My Story
                    </motion.a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-20"
            >
                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="cursor-pointer group"
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-gray-400 dark:text-white/40 text-xs sm:text-sm font-black uppercase tracking-wider group-hover:text-primary dark:group-hover:text-white transition-colors">
                            Scroll
                        </span>
                        <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 dark:text-white/40 group-hover:text-primary dark:group-hover:text-white transition-colors" />
                    </div>
                </motion.div>
            </motion.div>

            <VideoModal
                isOpen={isVideoModalOpen}
                onClose={() => setIsVideoModalOpen(false)}
                videoId={SITE_CONFIG.heroVideoId}
            />
        </section>
    );
};
