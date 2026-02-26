import React from 'react';
import { Plus, ShoppingCart } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

const Suggestions = ({ suggestions }) => {
    if (!suggestions || suggestions.length === 0) return null;

    return (
        <div className="mt-12 w-full max-w-4xl mx-auto">
            <h4 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-200 px-2 uppercase tracking-widest text-sm">Suggested for you</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.slice(0, 8).map((item, idx) => (
                    <div
                        key={idx}
                        className={`flex items-center justify-between p-5 bg-white dark:bg-slate-900 border-2 rounded-2xl transition-all group shadow-sm hover:shadow-md ${item.available
                            ? 'border-slate-100 dark:border-slate-800 hover:border-accent-light dark:hover:border-accent-dark'
                            : 'border-red-100/30 dark:border-red-900/10 opacity-75'
                            }`}
                    >
                        <div className="flex flex-col">
                            <span className={`font-bold text-lg ${item.available ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500 line-through'}`}>
                                {item.domain}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${item.available
                                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                                    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                    }`}>
                                    {item.available ? 'Available' : 'Taken'}
                                </span>
                                {item.available && item.price && (
                                    <span className="text-accent-light dark:text-accent-dark font-black text-sm">
                                        • {formatPrice(item.price, item.currency)}
                                    </span>
                                )}
                            </div>
                        </div>
                        {item.available ? (
                            <button
                                onClick={() => window.open(`https://www.godaddy.com/domainsearch/find?checkAvail=1&domainToCheck=${item.domain}`, '_blank')}
                                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-accent-light group-hover:text-white transition-all active:scale-90"
                                title="Buy Now"
                            >
                                <ShoppingCart size={18} />
                            </button>
                        ) : (
                            <div className="p-3 text-slate-300 dark:text-slate-700">
                                <Plus size={18} className="rotate-45" />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Suggestions;
