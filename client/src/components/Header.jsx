import React from 'react';
import { Moon, Sun, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = ({ darkMode, setDarkMode }) => {
    return (
        <header className="py-6 px-4 md:px-8 flex justify-between items-center max-w-7xl mx-auto w-full">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                <div className="bg-accent-light dark:bg-accent-dark p-2 rounded-lg">
                    <Globe className="text-white w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    Domain<span className="text-accent-light dark:text-accent-dark">Check</span>
                </h1>
            </Link>

            <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
                {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-slate-600" />}
            </button>
        </header>
    );
};

export default Header;
