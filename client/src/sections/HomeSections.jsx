import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Shield, Search, Star, MessageSquare, BarChart } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

export const Features = () => (
    <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">Powered by Excellence</h2>
            <div className="h-1 w-20 bg-accent-light mx-auto rounded-full"></div>
        </div>
        <motion.div
            variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
            {[
                { title: 'Lightning Fast', icon: <Zap />, desc: 'Real-time GoDaddy API integration for instant domain results.' },
                { title: 'Secure & Private', icon: <Shield />, desc: 'Your searches are encrypted and never stored or sold.' },
                { title: 'Wide Search', icon: <Search />, desc: 'Access to hundreds of TLDs beyond just .com and .net.' }
            ].map((f, i) => (
                <motion.div key={i} variants={itemVariants} className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group">
                    <div className="text-accent-light dark:text-accent-dark mb-4 transition-transform group-hover:scale-110 duration-200">{f.icon}</div>
                    <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{f.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400">{f.desc}</p>
                </motion.div>
            ))}
        </motion.div>
    </section>
);

export const Stats = () => (
    <section className="py-20 bg-accent-light dark:bg-accent-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
                { label: 'Searches Daily', val: '50K+' },
                { label: 'Extensions', val: '300+' },
                { label: 'Happy Users', val: '1M+' },
                { label: 'Uptime', val: '99.9%' }
            ].map((s, i) => (
                <div key={i}>
                    <div className="text-3xl md:text-5xl font-black mb-2 tracking-tight">{s.val}</div>
                    <div className="text-white/80 font-medium text-sm md:text-base uppercase tracking-widest">{s.label}</div>
                </div>
            ))}
        </div>
    </section>
);

export const Testimonials = () => (
    <section className="py-24 px-4 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">Trusted by Entrepreneurs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { name: 'Sarah J.', role: 'Founder, Techflow', text: '“Finding the perfect domain for my startup was effortless with DomainCheck. The suggestions were brilliant!”' },
                    { name: 'Mark L.', role: 'Product Manager', text: '“The speed is unrivaled. I check all my client ideas here first. Clean, fast, and professional UI.”' }
                ].map((t, i) => (
                    <div key={i} className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-accent-light text-accent-light" />)}
                        </div>
                        <p className="text-lg italic text-slate-700 dark:text-slate-300 mb-6">{t.text}</p>
                        <div className="font-bold text-slate-900 dark:text-white">{t.name}</div>
                        <div className="text-sm text-slate-500">{t.role}</div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export const FAQ = () => (
    <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">Questions?</h2>
            <div className="space-y-6">
                {[
                    { q: 'Is domain searching free?', a: 'Yes, searching for availability is completely free! You only pay when you decide to register through our partner GoDaddy.' },
                    { q: 'Can I check premium domains?', a: 'Yes, our engine identifies premium domains and displays their appraised market value when available.' }
                ].map((f, i) => (
                    <div key={i} className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                        <div className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-accent-light" /> {f.q}
                        </div>
                        <p className="text-slate-500 dark:text-slate-400">{f.a}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export const CTA = () => (
    <section className="py-20 px-4 bg-white dark:bg-slate-950 text-center">
        <div className="max-w-4xl mx-auto p-12 rounded-[3rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-light/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <h2 className="text-4xl font-bold mb-6">Ready to launch your dream?</h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">Stop waiting. Start building. Your perfect domain name is just a click away.</p>
            <Link to="/">
                <button className="bg-accent-light px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-transform">Get Started Now</button>
            </Link>
        </div>
    </section>
);
