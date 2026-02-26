import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

const SearchSection = ({ onSearch, loading }) => {
    const [domain, setDomain] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (domain.trim()) {
            onSearch(domain.trim());
        }
    };

    return (
        <section className="py-12 px-4 flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                Find your perfect <span className="text-accent-light dark:text-accent-dark">domain</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl text-lg">
                Check availability and get instant results from the world's most popular extensions.
            </p>

            <form
                onSubmit={handleSubmit}
                className="relative w-full max-w-2xl flex items-center group"
            >
                <div className="absolute left-4 text-slate-400 group-focus-within:text-accent-light transition-colors">
                    <Search />
                </div>
                <input
                    type="text"
                    placeholder="example.com"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="w-full pl-12 pr-32 py-5 text-xl rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:border-accent-light dark:focus:border-accent-dark outline-none transition-all shadow-lg focus:shadow-accent-light/10"
                />
                <button
                    type="submit"
                    disabled={loading || !domain.trim()}
                    className="absolute right-2 px-8 py-3.5 rounded-xl bg-accent-light dark:bg-accent-dark text-white font-bold hover:opacity-90 disabled:opacity-50 transition-all active:scale-95 flex items-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : 'Search'}
                </button>
            </form>
        </section>
    );
};

export default SearchSection;
