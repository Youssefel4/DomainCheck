import React from 'react';
import { CheckCircle2, XCircle, ShoppingCart } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

const ResultCard = ({ result }) => {
    if (!result) return null;

    const { domain, available, price, currency } = result;

    return (
        <div className={`mt-8 w-full max-w-2xl mx-auto p-6 rounded-2xl border-2 transition-all ${available
            ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800/50'
            : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/50'
            }`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    {available
                        ? <CheckCircle2 className="w-10 h-10 text-green-500" />
                        : <XCircle className="w-10 h-10 text-red-500" />
                    }
                    <div>
                        <h3 className="text-2xl font-bold break-all">{domain}</h3>
                        <p className={`font-medium ${available ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {available ? 'Available' : 'Domain is Taken'}
                        </p>
                    </div>
                </div>

                {available && (
                    <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0">
                        <div className="text-right">
                            <span className="text-slate-500 text-sm block">First Year</span>
                            <span className="text-2xl font-black text-slate-900 dark:text-white">
                                {formatPrice(price, currency)}
                            </span>
                        </div>
                        <button
                            onClick={() => window.open(`https://www.godaddy.com/domainsearch/find?checkAvail=1&domainToCheck=${domain}`, '_blank')}
                            className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95"
                        >
                            <ShoppingCart size={18} />
                            Buy
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResultCard;
