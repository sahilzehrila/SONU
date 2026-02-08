import { SITE_CONFIG } from "../constants/siteConfig";
import { GraduationCap, MapPin, Heart, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { handleThumbnailError } from "../utils/lib";
import { useRef } from "react";

export const About = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 20]);

    return (
        <section
            id="about"
            ref={containerRef}
            className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-5 md:px-6 overflow-hidden bg-gradient-to-br from-pink-50/50 via-white to-purple-50/30 dark:from-black dark:via-gray-900 dark:to-black transition-colors duration-700"
        >
            {/* Cool Background Elements */}
            <motion.div
                style={{ y: y1, rotate }}
                className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-primary/30 to-pink-500/20 rounded-full blur-[100px] -z-10 opacity-50 dark:opacity-20"
            />
            <motion.div
                style={{ y: y2, rotate: -rotate }}
                className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-tr from-secondary/40 to-purple-500/20 rounded-full blur-[100px] -z-10 opacity-50 dark:opacity-20"
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row gap-10 sm:gap-12 md:gap-16 lg:gap-20 items-center">
                    {/* Enhanced Image Grid */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                            {/* Floating Decorative Elements */}
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                    rotate: [0, 360],
                                }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="absolute -top-10 -left-10 text-primary/20 dark:text-primary/10 hidden md:block"
                            >
                                <Sparkles size={80} />
                            </motion.div>

                            {/* Main Image */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, x: -50 }}
                                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="relative group perspective-1000"
                            >
                                <motion.div
                                    whileHover={{ rotateY: 10, rotateX: -5, scale: 1.05 }}
                                    className="aspect-[4/5] bg-gradient-to-br from-pink-200 to-purple-200 dark:from-gray-800 dark:to-gray-700 rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl relative transform-gpu transition-all duration-500"
                                >
                                    <img
                                        src={SITE_CONFIG.profilePic}
                                        alt="Profile"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        onError={handleThumbnailError}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 dark:opacity-40" />

                                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 backdrop-blur-md bg-white/10 dark:bg-black/20 border-t border-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="flex items-center gap-2 text-white font-black italic tracking-widest text-xs sm:text-sm">
                                            <Heart size={16} fill="white" className="animate-pulse text-pink-400" />
                                            {SITE_CONFIG.nickname.toUpperCase()}
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Right Grid Column */}
                            <div className="flex flex-col gap-3 sm:gap-4 md:gap-6 mt-10 sm:mt-16 md:mt-24">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                    className="aspect-square bg-white dark:bg-gray-800 rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-xl border border-pink-100 dark:border-gray-700 p-2"
                                >
                                    <img
                                        src={SITE_CONFIG.facebookPic}
                                        alt="Action"
                                        className="w-full h-full object-cover rounded-xl sm:rounded-[1.5rem]"
                                        onError={handleThumbnailError}
                                    />
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                    className="bg-primary p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] shadow-xl relative overflow-hidden group"
                                >
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0] }}
                                        transition={{ duration: 5, repeat: Infinity }}
                                        className="absolute -right-4 -bottom-4 opacity-20 text-white"
                                    >
                                        <Heart size={100} fill="white" />
                                    </motion.div>
                                    <p className="text-white font-playfair italic text-xs sm:text-sm md:text-base text-center relative z-10">
                                        "Creating magic in every frame."
                                    </p>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6 sm:space-y-8">
                        <div className="space-y-4">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="inline-block py-2 px-4 rounded-full bg-primary/10 dark:bg-primary/20 text-primary font-black text-[10px] sm:text-xs uppercase tracking-[0.3em] border border-primary/20"
                            >
                                Behind the Lens
                            </motion.span>

                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black italic tracking-tighter leading-[0.8] transition-colors dark:text-white"
                            >
                                Meet <span className="text-primary not-italic">Sonu</span>
                            </motion.h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                        >
                            {SITE_CONFIG.about}
                        </motion.p>

                        {/* Education Staggered */}
                        <div className="space-y-4 pt-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="flex items-center justify-center lg:justify-start gap-3"
                            >
                                <GraduationCap className="text-primary" size={28} />
                                <h3 className="text-lg sm:text-xl font-black uppercase tracking-widest transition-colors dark:text-white">Academic Path</h3>
                            </motion.div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                                {SITE_CONFIG.education.map((edu, idx) => (
                                    <motion.div
                                        key={edu.school}
                                        initial={{ opacity: 0, x: 30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 * idx }}
                                        whileHover={{ x: 10 }}
                                        className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-pink-100/50 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-3 transition-colors hover:bg-white dark:hover:bg-gray-800 shadow-sm hover:shadow-md"
                                    >
                                        <div className="text-center sm:text-left">
                                            <h4 className="font-bold text-sm sm:text-base transition-colors dark:text-white">{edu.school}</h4>
                                            <p className="text-xs text-primary font-bold uppercase">{edu.degree}</p>
                                        </div>
                                        <span className="text-[10px] font-black bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full transition-colors dark:text-gray-300">
                                            {edu.period}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Location Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest text-[10px]"
                        >
                            <MapPin size={14} className="text-primary" />
                            Based in {SITE_CONFIG.location}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
