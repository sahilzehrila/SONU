import { useEffect, useState } from "react";
import { Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const AudioInteraction = () => {
    const [hasInteracted, setHasInteracted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [audio] = useState(new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3")); // Smooth notification sound

    useEffect(() => {
        const handleInteraction = () => {
            if (!hasInteracted) {
                setHasInteracted(true);
                // Play sound bite - user requested branded sound bite
                // Using a soft chime for first interaction
                audio.volume = 0.3;
                audio.play().catch(() => { });
                setIsPlaying(true);
                setTimeout(() => setIsPlaying(false), 2000);
            }
        };

        window.addEventListener("scroll", handleInteraction, { once: true });
        window.addEventListener("click", handleInteraction, { once: true });

        return () => {
            window.removeEventListener("scroll", handleInteraction);
            window.removeEventListener("click", handleInteraction);
        };
    }, [hasInteracted, audio]);

    return (
        <AnimatePresence>
            {isPlaying && (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="fixed bottom-10 right-10 z-[100] glass px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl border-primary/20"
                >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <Volume2 size={16} />
                    </div>
                    <span className="text-sm font-bold italic">Welcome, Guest! ✨</span>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
