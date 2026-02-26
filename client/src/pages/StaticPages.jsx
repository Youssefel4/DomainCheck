import React from 'react';
import { motion } from 'framer-motion';

const PageWrapper = ({ title, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 py-20 min-h-[60vh]"
    >
        <h1 className="text-4xl md:text-5xl font-black mb-12 text-slate-900 dark:text-white tracking-tight leading-none text-center">
            {title}
        </h1>
        <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed space-y-8">
            {children}
        </div>
    </motion.div>
);

export const About = () => (
    <PageWrapper title="About DomainCheck">
        <p className="text-xl">
            Founded on the principle of accessibility, DomainCheck is the world’s most intuitive platform for discovering your digital identity.
        </p>
        <p>
            In an era where a domain name is the cornerstone of every brand, we provide the tools to search, compare, and strategize your online presence without the noise of traditional registrars. Our technology taps directly into wholesale registries to give you real-time data at the click of a button.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose mt-12">
            <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Our Mission</h3>
                <p className="text-sm">To empower creators and small businesses by simplifying the complexity of the global domain market.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Our Values</h3>
                <p className="text-sm">Transparency, privacy, and performance-first engineering are at the core of everything we build.</p>
            </div>
        </div>
    </PageWrapper>
);

export const Contact = () => (
    <PageWrapper title="Get in Touch">
        <p className="text-center text-xl mb-12">Have a question or feedback? We’d love to hear from you.</p>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl max-w-2xl mx-auto border border-slate-100 dark:border-slate-800 not-prose">
            <form className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 ring-accent-light outline-none transition-all dark:text-white" placeholder="John Doe" />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 ring-accent-light outline-none transition-all dark:text-white" placeholder="john@example.com" />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                    <textarea className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 ring-accent-light outline-none transition-all dark:text-white h-32" placeholder="Tell us how we can help..."></textarea>
                </div>
                <button className="w-full bg-accent-light py-4 rounded-xl font-black text-white hover:opacity-90 transition-opacity">Send Message</button>
            </form>
        </div>
    </PageWrapper>
);

export const Privacy = () => (
    <PageWrapper title="Privacy Policy">
        <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Information Collection</h2>
            <p>We do not store your domain searches. We only collect ephemeral data required to facilitate the API request to GoDaddy. No personal information is logged unless you explicitly provide it via contact forms.</p>
        </section>
        <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Cookies</h2>
            <p>We use local storage only to remember your theme preference (Dark/Light mode). No tracking cookies or third-party advertising cookies are used on this platform.</p>
        </section>
    </PageWrapper>
);

export const Terms = () => (
    <PageWrapper title="Terms of Service">
        <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Usage</h2>
            <p>This application is for domain availability search purposes only. We are not a registrar. Actual purchases are completed through GoDaddy.com.</p>
        </section>
        <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Disclaimer</h2>
            <p>While we strive for 100% accuracy, domain availability can change instantly. Final availability is determined at the time of purchase on the registrar’s platform.</p>
        </section>
    </PageWrapper>
);
