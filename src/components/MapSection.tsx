import { motion } from "framer-motion";
import { MapPin, Navigation, Compass, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../constants/siteConfig";

export const MapSection = () => {
    return (
        <section id="map" className="py-20 md:py-32 px-4 md:px-6 relative bg-white dark:bg-black transition-colors duration-700 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 md:mb-24">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-black tracking-[0.2em] uppercase text-[10px] md:text-sm block mb-4"
                    >
                        Lifestyle Trail
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-8xl font-black italic tracking-tighter dark:text-white leading-[0.85]"
                    >
                        Where I <span className="text-primary not-italic">Create</span>
                    </motion.h2>
                </div>

                <div className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl h-[400px] md:h-[700px] group border border-gray-100 dark:border-gray-800">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119743.411604584!2d85.789115682856!3d20.46252104675545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1900a63162383d%3A0xc3f982143f2908!2sCuttack%2C%20Odisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="grayscale contrast-125 brightness-110 dark:invert-[0.9] dark:hue-rotate-180 dark:brightness-100 dark:contrast-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:dark:invert-0"
                    ></iframe>

                    {/* Artistic Overlay */}
                    <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 pointer-events-none" />

                    {/* Floating Base Card */}
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                        className="absolute top-6 right-6 bottom-6 md:top-12 md:right-12 md:bottom-auto glass dark:bg-black/60 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl w-full max-w-[300px] md:max-w-md border border-white/40 dark:border-white/10 ring-1 ring-black/5 flex flex-col justify-center gap-6"
                    >
                        <div className="relative mx-auto lg:mx-0">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                                className="w-20 h-20 md:w-28 md:h-28 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center text-primary"
                            >
                                <Compass size={40} className="md:w-12 md:h-12" />
                            </motion.div>
                            <div className="absolute -top-2 -right-2 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg">
                                <Sparkles size={16} className="text-primary" />
                            </div>
                        </div>

                        <div className="text-center lg:text-left">
                            <h4 className="font-black text-2xl md:text-4xl text-gray-900 dark:text-white mb-2 italic">Current Base</h4>
                            <p className="text-sm md:text-xl text-primary font-black uppercase tracking-widest">{SITE_CONFIG.location}</p>
                        </div>

                        <div className="space-y-6">
                            <p className="text-sm md:text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed italic text-center lg:text-left">
                                "Creating lifestyle content and capturing the soul of Odisha's Silver City, one frame at a time."
                            </p>

                            <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                            <div className="flex items-center justify-center lg:justify-start gap-4 text-primary font-black text-xs md:text-sm uppercase tracking-[0.3em]">
                                <MapPin size={20} fill="currentColor" className="text-primary/30" />
                                Exploring Locally
                            </div>
                        </div>

                        <div className="mt-4 flex justify-center lg:justify-start">
                            <motion.button
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary text-white px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-primary/30 group"
                            >
                                <Navigation size={18} fill="white" className="group-hover:rotate-12 transition-transform" />
                                Get Directions
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
