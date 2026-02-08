import { motion } from "framer-motion";
import { Video, Image, Users, TrendingUp, Target, Megaphone } from "lucide-react";

interface Service {
    icon: typeof Video;
    title: string;
    description: string;
    features: string[];
    popular?: boolean;
}

const SERVICES: Service[] = [
    {
        icon: Video,
        title: "Video Content Creation",
        description: "Professional vlogs and video content showcasing your brand",
        features: [
            "YouTube Vlogs & Reviews",
            "Product Unboxing Videos",
            "Tutorial & How-To Content",
            "Behind-the-Scenes Footage"
        ],
        popular: true
    },
    {
        icon: Image,
        title: "Social Media Posts",
        description: "Engaging posts across Instagram and Facebook platforms",
        features: [
            "Instagram Feed Posts",
            "Instagram Reels & Stories",
            "Facebook Posts & Stories",
            "Carousel Posts"
        ],
        popular: true
    },
    {
        icon: Users,
        title: "Brand Ambassador",
        description: "Long-term partnerships representing your brand values",
        features: [
            "Multi-Platform Presence",
            "Regular Brand Mentions",
            "Exclusive Content Series",
            "Event Appearances"
        ]
    },
    {
        icon: TrendingUp,
        title: "Product Reviews",
        description: "Honest and detailed reviews that drive purchasing decisions",
        features: [
            "In-Depth Product Testing",
            "Comparison Reviews",
            "First Impressions Videos",
            "Long-Term Usage Updates"
        ]
    },
    {
        icon: Target,
        title: "Event Coverage",
        description: "Live coverage and promotion of your events and launches",
        features: [
            "Event Vlogging",
            "Live Instagram Stories",
            "Event Photography",
            "Post-Event Highlights"
        ]
    },
    {
        icon: Megaphone,
        title: "Brand Campaigns",
        description: "Creative campaigns tailored to your marketing goals",
        features: [
            "Giveaway Collaborations",
            "Challenge Campaigns",
            "Awareness Campaigns",
            "Launch Promotions"
        ]
    },
];

export const ServicesOfferings = () => {
    return (
        <section id="services" className="py-10 sm:py-14 md:py-18 lg:py-24 px-4 sm:px-5 md:px-6 bg-white dark:bg-black relative overflow-hidden transition-colors duration-700">
            {/* Background Decoration */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-3xl -z-10 opacity-50 dark:opacity-10" />
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-tl from-purple-200/20 to-pink-200/20 rounded-full blur-3xl -z-10 opacity-50 dark:opacity-10" />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-primary bg-primary/10 dark:bg-primary/20 px-4 sm:px-6 py-2 rounded-full mb-4 sm:mb-6"
                    >
                        What I Offer
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 sm:mb-4 md:mb-6 italic leading-tight dark:text-white"
                    >
                        Services & <span className="bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">Offerings</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
                    >
                        Professional content creation and influencer marketing services tailored to amplify your brand's voice and reach
                    </motion.p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
                    {SERVICES.map((service, idx) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 50, rotateX: 20 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: idx * 0.1,
                                type: "spring",
                                stiffness: 80,
                                damping: 15
                            }}
                            whileHover={{ y: -12, scale: 1.02 }}
                            className="group relative perspective-1000"
                        >
                            {/* Popular Badge */}
                            {service.popular && (
                                <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    className="absolute -top-3 -right-3 z-10"
                                >
                                    <div className="bg-gradient-to-r from-primary to-pink-500 text-white text-[9px] sm:text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg">
                                        Popular
                                    </div>
                                </motion.div>
                            )}

                            <div className="h-full bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 dark:border-gray-800 group-hover:border-primary/30">
                                {/* Icon */}
                                <div className="mb-4 sm:mb-5 md:mb-6">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-2xl sm:rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">
                                        <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-2 sm:mb-3 text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Features */}
                                <ul className="space-y-2 sm:space-y-2.5">
                                    {service.features.map((feature, featureIdx) => (
                                        <motion.li
                                            key={featureIdx}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 + featureIdx * 0.05 }}
                                            className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300"
                                        >
                                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary mt-1.5 sm:mt-2 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
