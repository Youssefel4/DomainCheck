import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchSection from './components/SearchSection';
import ResultCard from './components/ResultCard';
import Suggestions from './components/Suggestions';
import { Features, Stats, Testimonials, FAQ, CTA } from './sections/HomeSections';
import { About, Contact, Privacy, Terms } from './pages/StaticPages';
import { useDomain } from './hooks/useDomain';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true; // Default to true (Dark Mode)
  });

  const { loading, error, result, suggestions, checkAvailability } = useDomain();

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen transition-colors duration-200 bg-white dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={
              <main>
                <SearchSection onSearch={checkAvailability} loading={loading} />

                <div className="max-w-7xl mx-auto px-4 pb-12">
                  {error && (
                    <div className="mt-4 mx-auto max-w-2xl p-4 bg-red-100/10 border border-red-500/20 text-red-500 rounded-xl text-center font-medium">
                      {error}
                    </div>
                  )}

                  <ResultCard result={result} />

                  {!loading && (suggestions.length > 0 || result) && (
                    <Suggestions suggestions={suggestions} />
                  )}
                </div>

                <Features />
                <Stats />
                <Testimonials />
                <FAQ />
                <CTA />
              </main>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </div>

        <Footer />

        {/* Background Decorative Elements */}
        <div className="fixed -z-10 top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-50/50 dark:from-accent-light/5 to-transparent pointer-events-none"></div>
      </div>
    </Router>
  );
}

export default App;
