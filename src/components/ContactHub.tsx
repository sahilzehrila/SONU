import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Download, Send, MapPin, Phone, Sparkles, Heart } from "lucide-react";
import { SITE_CONFIG } from "../constants/siteConfig";
import { useState, useRef, type FormEvent } from "react";

export const ContactHub = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        inquiryType: 'Brand Collaboration',
        message: ''
    });
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const showToast = (message: string, type: 'success' | 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 5000);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            showToast('Please fill in all required fields', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }

        setIsSubmitting(true);

        try {
            const message = `*New Inquiry from ${formData.name}*\n\n` +
                `📧 Email: ${formData.email}\n` +
                `📋 Type: ${formData.inquiryType}\n\n` +
                `💬 Message:\n${formData.message}`;

            const whatsappUrl = `https://wa.me/${SITE_CONFIG.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');

            showToast('Opening WhatsApp... 🎉', 'success');

            setFormData({
                name: '',
                email: '',
                inquiryType: 'Brand Collaboration',
                message: ''
            });
        } catch (error) {
            showToast('Failed to open WhatsApp. Please try again.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDownloadMediaKit = () => {
        const message = `Hi ${SITE_CONFIG.nickname}! 👋\n\nI would like to request your media kit for potential collaboration opportunities.\n\nBest regards,`;
        const whatsappUrl = `https://wa.me/${SITE_CONFIG.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        showToast('Opening WhatsApp...', 'success');
    };

    return (
        <section id="collab" className="py-20 md:py-32 px-4 md:px-6 bg-gray-50 dark:bg-black transition-colors duration-700 overflow-hidden relative">
            {/* Background Blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[100px] -z-10" />

            {/* Toast Notification */}
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className={`fixed bottom-8 right-8 z-[100] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold border ${toast.type === 'success'
                            ? 'bg-white dark:bg-gray-900 border-green-500 text-green-600 dark:text-green-400'
                            : 'bg-white dark:bg-gray-900 border-red-500 text-red-600 dark:text-red-400'
                            }`}
                    >
                        {toast.type === 'success' ? <Sparkles size={20} /> : <XCircle size={20} />}
                        <span>{toast.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    {/* Left: Branding & Info */}
                    <div className="space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <motion.span
                                whileHover={{ scale: 1.05 }}
                                className="inline-block py-2 px-6 rounded-full bg-primary/10 dark:bg-primary/20 text-primary font-black text-xs uppercase tracking-widest border border-primary/20"
                            >
                                Collaboration & Inquiries
                            </motion.span>
                            <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-[0.85] dark:text-white">
                                Let's <span className="text-primary not-italic">Work</span><br />
                                Together
                            </h2>
                            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed pt-4 font-medium">
                                Ready to bring your vision to life? Whether it's a brand collab, modeling project, or event appearance, I'm just a message away.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                                {
                                    icon: Mail,
                                    label: 'Email Me',
                                    value: SITE_CONFIG.email,
                                    href: `mailto:${SITE_CONFIG.email}`,
                                    color: 'group-hover:text-primary'
                                },
                                {
                                    icon: MessageCircle,
                                    label: 'WhatsApp',
                                    value: SITE_CONFIG.phone,
                                    href: SITE_CONFIG.socials.whatsapp,
                                    color: 'group-hover:text-green-500'
                                },
                                {
                                    icon: MapPin,
                                    label: 'Based In',
                                    value: SITE_CONFIG.location,
                                    href: '#',
                                    color: 'group-hover:text-blue-500'
                                },
                                {
                                    icon: Phone,
                                    label: 'Personal Cell',
                                    value: SITE_CONFIG.phone,
                                    href: `tel:${SITE_CONFIG.phone}`,
                                    color: 'group-hover:text-purple-500'
                                }
                            ].map((item, idx) => (
                                <motion.a
                                    key={item.label}
                                    href={item.href}
                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ y: -8 }}
                                    className="p-8 bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-xl group hover:shadow-2xl transition-all duration-500"
                                >
                                    <div className="w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:bg-primary/10 group-hover:scale-110 group-hover:rotate-6">
                                        <item.icon className="text-gray-400 dark:text-gray-500 group-hover:text-primary transition-colors" size={28} />
                                    </div>
                                    <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">{item.label}</p>
                                    <p className={`font-black text-gray-900 dark:text-gray-100 text-lg transition-colors ${item.color}`}>{item.value}</p>
                                </motion.a>
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleDownloadMediaKit}
                            className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 group flex items-center justify-center gap-4 py-6 rounded-full font-black text-xl shadow-2xl transition-all relative overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                Download Media Kit <Download size={24} className="group-hover:translate-y-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 shadow-inner" />
                        </motion.button>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, rotate: 5, y: 50 }}
                            whileInView={{ opacity: 1, rotate: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, type: "spring" }}
                            className="bg-white dark:bg-gray-900 p-8 md:p-14 rounded-[3rem] md:rounded-[4rem] shadow-2xl relative border border-gray-100 dark:border-gray-800 overflow-hidden group"
                        >
                            {/* Form Header */}
                            <div className="mb-12">
                                <div className="flex items-center gap-3 text-primary mb-4">
                                    <Heart size={24} fill="currentColor" className="animate-pulse" />
                                    <span className="text-xs font-black uppercase tracking-[0.3em]">Quick Contact</span>
                                </div>
                                <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter dark:text-white">
                                    Drop <span className="text-primary not-italic">A</span> Line
                                </h3>
                            </div>

                            <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 ml-4">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your name"
                                            className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary/30 rounded-2xl p-5 outline-none transition-all dark:text-white font-bold"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 ml-4">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="email@example.com"
                                            className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary/30 rounded-2xl p-5 outline-none transition-all dark:text-white font-bold"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 ml-4">Inquiry Type</label>
                                    <div className="relative">
                                        <select
                                            value={formData.inquiryType}
                                            onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                                            className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary/30 rounded-2xl p-5 outline-none transition-all appearance-none cursor-pointer dark:text-white font-bold"
                                        >
                                            <option>Brand Collaboration</option>
                                            <option>Event Appearance</option>
                                            <option>Modeling Project</option>
                                            <option>Other / General</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            {/* Custom arrow if needed */}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 ml-4">Message</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Tell me about your amazing project..."
                                        className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary/30 rounded-[2rem] p-6 outline-none transition-all dark:text-white font-bold resize-none"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-primary hover:bg-primary-dark text-white py-6 rounded-2xl font-black text-xl shadow-xl shadow-primary/20 flex items-center justify-center gap-4 transition-all"
                                >
                                    {isSubmitting ? 'Sending...' : (
                                        <>
                                            Shoot Message <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        </motion.div>

                        {/* Floating Decorative Element */}
                        <motion.div
                            animate={{ rotate: [0, 10, 0], y: [0, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary rounded-3xl flex items-center justify-center shadow-2xl z-20 hidden md:flex"
                        >
                            <Sparkles className="text-white" size={40} />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const XCircle = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
);
