import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Heart, Play } from "lucide-react";
import { useState, useEffect } from "react";
import { SITE_CONFIG } from "../constants/siteConfig";
import { VideoModal } from "./VideoModal";
import { getLatestVideos, type Video } from "../utils/youtube";

interface InstagramPost {
    id: string | number;
    type: 'video' | 'image';
    src: string;
    likes: string;
    link: string;
    videoId?: string;
}

export const InstagramFeed = () => {
    const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
    const [videos, setVideos] = useState<Video[]>([]);

    useEffect(() => {
        getLatestVideos()
            .then(setVideos);
    }, []);

    // Generate dynamic Instagram-like posts from YouTube feed for real-time updates
    const profilePosts: InstagramPost[] = videos.map((v) => ({
        id: v.id,
        type: 'video',
        src: v.thumbnail,
        likes: v.views,
        link: v.link,
        videoId: v.id
    }));

    return (
        <section id="instagram" className="py-20 md:py-32 px-4 md:px-6 overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-700">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 md:mb-20 gap-8 text-center md:text-left">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-black tracking-[0.3em] uppercase text-xs md:text-sm block mb-4"
                        >
                            Social Journal
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-8xl font-black italic mb-4 dark:text-white leading-[0.8]"
                        >
                            Pro<span className="text-primary not-italic">file</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-gray-500 dark:text-gray-400 italic font-medium text-lg"
                        >
                            "Sharing my journey, one post at a time."
                        </motion.p>
                    </div>
                    <motion.a
                        href={SITE_CONFIG.socials.instagram}
                        target="_blank"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full md:w-auto flex items-center justify-center gap-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white px-10 py-5 rounded-full font-black shadow-2xl transition-all"
                    >
                        <Instagram size={24} />
                        Follow {SITE_CONFIG.handle}
                    </motion.a>
                </div>

                <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
                    <AnimatePresence mode="popLayout">
                        {profilePosts.map((post, idx) => (
                            <motion.div
                                key={post.id}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                whileHover={{ scale: 1.02, rotate: 1 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => post.videoId && setSelectedVideoId(post.videoId)}
                                className="relative group aspect-square overflow-hidden rounded-[2rem] md:rounded-[4rem] cursor-pointer shadow-xl bg-gray-100 dark:bg-gray-800 border border-transparent hover:border-primary/50 transition-all duration-500"
                            >
                                <img
                                    src={post.src}
                                    alt={`Profile post ${post.id}`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {post.type === 'video' && (
                                    <div className="absolute top-4 right-4 md:top-8 md:right-8 text-white drop-shadow-lg bg-black/20 backdrop-blur-md p-2 rounded-xl">
                                        <Play fill="white" size={16} className="md:w-6 md:h-6" />
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 text-white font-black text-xl backdrop-blur-[1px]">
                                    <div className="flex items-center gap-3 text-base md:text-2xl italic tracking-tighter">
                                        <Heart fill="currentColor" className="text-primary" size={24} />
                                        {post.likes}
                                    </div>
                                    <span className="text-xs font-black border-2 border-white/50 px-6 py-2 rounded-full flex items-center gap-2 uppercase tracking-widest bg-white/10">
                                        Watch Now <Play size={12} fill="currentColor" />
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                <div className="mt-20 text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700"
                    >
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <p className="text-gray-400 dark:text-gray-500 font-black uppercase tracking-[0.2em] text-[10px] md:text-xs">
                            Journaling with {SITE_CONFIG.handle}
                        </p>
                    </motion.div>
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
