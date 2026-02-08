import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Handles YouTube thumbnail loading errors by falling back to lower qualities
 * sequence: hqdefault -> mqdefault -> default -> 0 -> generic fallback
 */
export const handleThumbnailError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.target as HTMLImageElement;
    const src = img.src;

    // Direct YouTube URL checks
    const isYouTube = src.includes("img.youtube.com");

    // Prevent infinite loops 
    const errorCount = parseInt(img.dataset.errorCount || "0");
    if (errorCount > 5) {
        // Absolute final safety: high quality placeholder that's likely cached or generic
        img.src = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=400&q=80";
        return;
    }
    img.dataset.errorCount = (errorCount + 1).toString();

    if (isYouTube) {
        if (src.includes("maxresdefault")) {
            img.src = src.replace("maxresdefault", "hqdefault");
        } else if (src.includes("hqdefault")) {
            img.src = src.replace("hqdefault", "mqdefault");
        } else if (src.includes("mqdefault")) {
            img.src = src.replace("mqdefault", "0.jpg");
        } else if (src.includes("0.jpg")) {
            img.src = src.replace("0.jpg", "default.jpg");
        } else {
            // If all YT variants fail, use a high-quality lifestyle placeholder
            img.src = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=400&q=80";
        }
    } else {
        // For non-youtube images (like profile pics), use a generic avatar fallback
        img.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80";
    }
};
