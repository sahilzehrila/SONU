import { motion } from "framer-motion";
import { Youtube, Play } from "lucide-react";
import { useState } from "react";
import { MOCK_VIDEOS, SITE_CONFIG } from "../constants/siteConfig";
import { VideoModal } from "./VideoModal";
import { handleThumbnailError } from "../utils/lib";

export const YouTubeFeed = () => {
    const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

    return (
        <section id="vlogs" className="py-20 md:py-32 px-4 md:px-6 bg-gray-50 dark:bg-gray-950 transition-colors duration-700 overflow-hidden relative">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-20 gap-8 md:gap-6 text-center md:text-left">
                    <div className="w-full">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-black tracking-[0.2em] uppercase text-xs md:text-sm block mb-4"
                        >
                            Explore My Journey
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl sm:text-5xl md:text-8xl font-black italic tracking-tighter leading-[0.8] dark:text-white"
                        >
                            Latest <span className="text-primary not-italic">Vlogs</span>
                        </motion.h2>
                    </div>

                    <motion.a
                        href={SITE_CONFIG.socials.youtube}
                        target="_blank"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full md:w-auto bg-white dark:bg-gray-900 border-2 border-primary text-primary px-10 py-5 rounded-full font-black flex items-center justify-center gap-3 group hover:bg-primary hover:text-white transition-all duration-500 shadow-2xl"
                    >
                        Visit Channel <Youtube size={24} className="group-hover:rotate-12 transition-transform" />
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
                    {MOCK_VIDEOS.map((video, idx) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
                            whileHover={{ y: -15 }}
                            onClick={() => setSelectedVideoId(video.id)}
                            className="bg-white dark:bg-gray-900 p-5 rounded-[2.5rem] md:rounded-[3rem] group cursor-pointer h-full flex flex-col border border-gray-100 dark:border-gray-800 shadow-xl hover:shadow-[0_20px_40px_rgba(255,77,141,0.15)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500"
                        >
                            <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-8 shadow-2xl bg-gray-100 dark:bg-gray-800">
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    loading="lazy"
                                    onError={handleThumbnailError}
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 dark:border-white/10 scale-0 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                                        <Play className="text-white ml-2 shadow-glow" fill="currentColor" size={32} />
                                    </div>
                                </div>

                                <div className="absolute top-6 left-6 bg-white/10 dark:bg-black/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 dark:border-white/10">
                                    <p className="text-[10px] text-white font-black uppercase tracking-widest">{video.date}</p>
                                </div>
                            </div>

                            <div className="flex-grow px-2">
                                <h3 className="text-xl md:text-2xl font-black mb-6 line-clamp-2 leading-[1.2] text-gray-900 dark:text-white group-hover:text-primary transition-colors italic">
                                    {video.title}
                                </h3>
                            </div>

                            <div className="flex items-center justify-between text-xs pt-6 border-t border-gray-100 dark:border-gray-800 px-2 mt-auto">
                                <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 font-black">
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                                    <span className="uppercase tracking-widest">{video.views} Views</span>
                                </div>
                                <span className="text-primary font-black flex items-center gap-2 group/btn uppercase tracking-widest bg-primary/10 dark:bg-primary/20 px-4 py-2 rounded-full border border-primary/20">
                                    Play <Play size={14} fill="currentColor" className="group-hover/btn:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <VideoModal
                isOpen={!!selectedVideoId}
                onClose={() => setSelectedVideoId(null)}
                videoId={selectedVideoId || ""}
            />
        </section>
    );
};
