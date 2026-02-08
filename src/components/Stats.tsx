import { SITE_CONFIG } from "../constants/siteConfig";
import { motion } from "framer-motion";

export const Stats = () => {
    return (
        <section className="py-10 sm:py-14 md:py-18 lg:py-24 px-4 sm:px-5 md:px-6 bg-gray-50/50 dark:bg-black relative overflow-hidden transition-colors duration-700">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

            <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4 lg:gap-6">
                {SITE_CONFIG.stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 100,
                            damping: 15
                        }}
                        viewport={{ once: true }}
                        whileHover={{ y: -8, scale: 1.05 }}
                        className="bg-white dark:bg-gray-900 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl sm:rounded-2xl md:rounded-[2rem] lg:rounded-[3rem] text-center shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 border border-gray-100 dark:border-gray-800 group"
                    >
                        <motion.h3
                            initial={{ scale: 0.5 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-primary via-pink-500 to-purple-600 bg-clip-text text-transparent mb-1.5 sm:mb-2 md:mb-3 italic tracking-tighter group-hover:scale-110 transition-transform"
                        >
                            {stat.value}
                        </motion.h3>
                        <p className="text-[9px] sm:text-[10px] md:text-xs font-black text-gray-900 dark:text-gray-100 uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-0.5 sm:mb-1">
                            {stat.label}
                        </p>
                        <p className="text-[8px] sm:text-[9px] text-primary/60 dark:text-primary/40 font-black uppercase tracking-wide sm:tracking-widest italic">
                            {stat.platform}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
