import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 px-4 mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-accent-light dark:bg-accent-dark p-2 rounded-lg">
                            <Globe className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Domain<span className="text-accent-light dark:text-accent-dark">Check</span>
                        </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                        Leading the way in domain discovery and brand building since 2026. Fast, secure, and intuitive.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="text-slate-400 hover:text-accent-light transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-slate-400 hover:text-accent-light transition-colors"><Github size={20} /></a>
                        <a href="#" className="text-slate-400 hover:text-accent-light transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-sm tracking-widest">Solutions</h4>
                    <ul className="space-y-4 text-slate-500 dark:text-slate-400">
                        <li><Link to="/" className="hover:text-accent-light transition-colors">Domain Search</Link></li>
                        <li><a href="#" className="hover:text-accent-light transition-colors">Bulk Check</a></li>
                        <li><a href="#" className="hover:text-accent-light transition-colors">Transfer</a></li>
                        <li><a href="#" className="hover:text-accent-light transition-colors">Hosting</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-sm tracking-widest">Company</h4>
                    <ul className="space-y-4 text-slate-500 dark:text-slate-400">
                        <li><Link to="/about" className="hover:text-accent-light transition-colors">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-accent-light transition-colors">Contact</Link></li>
                        <li><a href="#" className="hover:text-accent-light transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-accent-light transition-colors">Blog</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-sm tracking-widest">Legal</h4>
                    <ul className="space-y-4 text-slate-500 dark:text-slate-400">
                        <li><Link to="/privacy" className="hover:text-accent-light transition-colors">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="hover:text-accent-light transition-colors">Terms of Service</Link></li>
                        <li><a href="#" className="hover:text-accent-light transition-colors">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800 mt-16 pt-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                <p>© 2026 DomainCheck. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
