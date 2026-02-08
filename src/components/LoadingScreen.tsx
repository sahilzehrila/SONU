import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG } from "../constants/siteConfig";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export const LoadingScreen = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hide loading screen after 2.5 seconds
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-white dark:bg-gray-950 overflow-hidden"
                >
                    {/* Animated Background Blobs */}
                    <div className="absolute inset-0 overflow-hidden opacity-50 dark:opacity-20 pointer-events-none">
                        <motion.div
                            animate={{
                                scale: [1, 1.3, 1],
                                rotate: [0, 180, 0],
                                x: [0, 50, 0],
                                y: [0, -50, 0]
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-gradient-to-br from-primary/30 via-pink-300/20 to-transparent rounded-full blur-[120px]"
                        />
                        <motion.div
                            animate={{
                                scale: [1.3, 1, 1.3],
                                rotate: [180, 0, 180],
                                x: [0, -50, 0],
                                y: [0, 50, 0]
                            }}
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-gradient-to-tr from-purple-500/30 via-secondary/20 to-transparent rounded-full blur-[120px]"
                        />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-12 px-4 w-full">
                        {/* Animated Logo/Profile */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, type: "spring" }}
                            className="relative"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.05, 1],
                                    rotate: [0, 5, 0]
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="w-28 h-28 sm:w-40 sm:h-40 rounded-[2.5rem] bg-gradient-to-br from-primary via-pink-400 to-purple-600 p-[3px] shadow-2xl shadow-primary/30"
                            >
                                <div className="w-full h-full rounded-[2.3rem] bg-white dark:bg-gray-900 p-1">
                                    <img
                                        src={SITE_CONFIG.profilePic}
                                        alt={SITE_CONFIG.nickname}
                                        className="w-full h-full rounded-[2rem] object-cover"
                                    />
                                </div>
                            </motion.div>

                            {/* Floating Elements Around Logo */}
                            {[0, 1, 2, 3].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{
                                        rotate: 360,
                                        scale: [1, 1.2, 1],
                                        opacity: [0.3, 1, 0.3]
                                    }}
                                    transition={{
                                        duration: 3 + i,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    className="absolute inset-0 pointer-events-none"
                                    style={{ rotate: i * 90 }}
                                >
                                    <Sparkles
                                        size={20 + i * 4}
                                        className="text-primary absolute"
                                        style={{ top: -20, right: -20 }}
                                    />
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Branding */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-center space-y-3"
                        >
                            <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter bg-gradient-to-r from-primary via-pink-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm uppercase">
                                {SITE_CONFIG.nickname}
                            </h1>
                            <div className="flex items-center justify-center gap-3">
                                <div className="h-[1px] w-8 sm:w-12 bg-primary/30" />
                                <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 font-black tracking-[0.4em] uppercase">
                                    {SITE_CONFIG.role}
                                </p>
                                <div className="h-[1px] w-8 sm:w-12 bg-primary/30" />
                            </div>
                        </motion.div>

                        {/* Premium Progress Loader */}
                        <div className="w-48 sm:w-64 h-[2px] bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden relative">
                            <motion.div
                                initial={{ x: "-100%" }}
                                animate={{ x: "0%" }}
                                transition={{ duration: 2.5, ease: "easeInOut" }}
                                className="absolute inset-0 bg-gradient-to-r from-primary via-pink-500 to-purple-600 shadow-[0_0_10px_#FF4D8D]"
                            />
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="text-[10px] font-black italic text-primary uppercase tracking-[0.2em] animate-pulse"
                        >
                            Igniting the vision...
                        </motion.p>
                    </div>

                    {/* Decorative Bottom Credit */}
                    <div className="absolute bottom-10 text-[10px] sm:text-xs font-black text-gray-300 dark:text-gray-700 tracking-[0.5em] uppercase">
                        RG Basket Excellence
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
