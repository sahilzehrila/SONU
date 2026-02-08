import { motion } from "framer-motion";
import { Sparkles, Star, Award, TrendingUp } from "lucide-react";

interface Brand {
    name: string;
    category: string;
    image: string;
    description: string;
}

const BRAND_COLLABORATIONS: Brand[] = [
    {
        name: "Fashion Brands",
        category: "Fashion & Lifestyle",
        image: "/api/placeholder/400/300",
        description: "Promoted lifestyle fashion collections and styling tips"
    },
    {
        name: "Local Businesses",
        category: "Food & Restaurants",
        image: "/api/placeholder/400/300",
        description: "Showcased Odisha's authentic cuisine and local eateries"
    },
    {
        name: "Travel & Tourism",
        category: "Tourism",
        image: "/api/placeholder/400/300",
        description: "Featured hidden gems and tourist spots in Odisha"
    },
    {
        name: "Beauty & Cosmetics",
        category: "Beauty",
        image: "/api/placeholder/400/300",
        description: "Reviewed and promoted beauty products and skincare"
    },
    {
        name: "Educational Brands",
        category: "Education",
        image: "/api/placeholder/400/300",
        description: "Promoted educational content and student resources"
    },
    {
        name: "Tech & Gadgets",
        category: "Technology",
        image: "/api/placeholder/400/300",
        description: "Reviewed lifestyle tech products and gadgets"
    },
];

export const BrandCollaborations = () => {
    return (
        <section id="brands" className="py-10 sm:py-14 md:py-18 lg:py-24 px-4 sm:px-5 md:px-6 bg-gradient-to-br from-purple-50/50 via-white to-pink-50/50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-500/10 to-purple-500/10 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-full mb-4 sm:mb-6"
                    >
                        <Award className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-primary">
                            Trusted By Brands
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 sm:mb-4 md:mb-6 italic leading-tight"
                    >
                        Brand <span className="bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">Collaborations</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        Partnering with amazing brands to create authentic content that resonates with my audience
                    </motion.p>
                </div>

                {/* Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16"
                >
                    {[
                        { icon: Star, label: "Successful Projects", value: "15+" },
                        { icon: TrendingUp, label: "Engagement Rate", value: "8.5%" },
                        { icon: Sparkles, label: "Happy Clients", value: "100%" },
                    ].map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + idx * 0.1 }}
                            className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 md:p-6 text-center shadow-lg border border-gray-100"
                        >
                            <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary mx-auto mb-1 sm:mb-2" />
                            <div className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 mb-0.5 sm:mb-1">
                                {stat.value}
                            </div>
                            <div className="text-[9px] sm:text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Brand Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
                    {BRAND_COLLABORATIONS.map((brand, idx) => (
                        <motion.div
                            key={brand.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
                        >
                            {/* Image */}
                            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center p-6">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-xl">
                                            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-black text-gray-900">
                                            {brand.name}
                                        </h3>
                                    </div>
                                </div>
                                <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                                    <span className="text-[9px] sm:text-[10px] font-black text-primary uppercase tracking-wider">
                                        {brand.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-4 sm:p-5 md:p-6">
                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    {brand.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-10 sm:mt-12 md:mt-16"
                >
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
                        Ready to collaborate and grow together?
                    </p>
                    <a
                        href="#home"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-primary via-pink-500 to-purple-500 text-white px-8 sm:px-10 md:px-12 py-3 sm:py-4 rounded-full font-black shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 text-sm sm:text-base"
                    >
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                        Let's Work Together
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
