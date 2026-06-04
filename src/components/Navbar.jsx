import React, { useState } from 'react';

export default function Navbar({ activeTab, setActiveTab, cartCount, isDarkMode, setIsDarkMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'wedding', label: 'Wedding Packages' },
    { id: 'brands', label: 'Partner Brands' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl dark:bg-on-background/70 border-b border-white/20 dark:border-outline-variant/10 shadow-sm transition-all duration-300">
        <div className="max-w-container-max mx-auto flex justify-between items-center px-gutter py-base h-[80px]">
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="font-headline-sm text-headline-sm font-bold text-primary dark:text-inverse-primary tracking-tight flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined star-filled text-[28px] text-primary dark:text-inverse-primary" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
            Lucky Enterprises
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-md font-label-md text-label-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors duration-200 py-1 ${
                  activeTab === link.id
                    ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary'
                    : 'text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-sm md:gap-md">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="p-2 text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary rounded-full hover:bg-surface-container dark:hover:bg-on-background transition-colors"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <span className="material-symbols-outlined text-[22px]">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Shopping Cart */}
            <button 
              onClick={() => handleNavClick('products')}
              className="p-2 text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary rounded-full hover:bg-surface-container dark:hover:bg-on-background transition-colors relative group"
            >
              <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-secondary text-white font-label-sm text-[10px] flex items-center justify-center rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile Placeholder */}
            <button className="hidden sm:block p-2 text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary rounded-full hover:bg-surface-container dark:hover:bg-on-background transition-colors">
              <span className="material-symbols-outlined text-[24px]">person</span>
            </button>

            {/* Primary Action Contact Us */}
            <button
              onClick={() => handleNavClick('contact')}
              className="hidden md:block bg-primary text-on-primary font-label-md text-label-md px-5 py-2.5 rounded-lg hover:bg-primary-container transition-colors shadow-sm"
            >
              Contact Us
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-on-surface-variant dark:text-surface-variant rounded-full hover:bg-surface-container dark:hover:bg-on-background transition-colors"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-[26px]">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Side Drawer */}
      <div 
        className={`fixed inset-0 z-40 bg-on-background/50 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`fixed top-0 right-0 bottom-0 w-[280px] bg-surface dark:bg-inverse-surface shadow-2xl p-md flex flex-col pt-32 gap-sm transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left font-headline-sm text-headline-sm py-3 px-4 rounded-lg transition-colors ${
                activeTab === link.id
                  ? 'bg-primary/10 text-primary dark:text-inverse-primary font-semibold'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-on-background'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left font-headline-sm text-headline-sm py-3 px-4 rounded-lg transition-colors ${
              activeTab === 'contact'
                ? 'bg-primary/10 text-primary dark:text-inverse-primary font-semibold'
                : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-on-background'
            }`}
          >
            Contact Us
          </button>
        </div>
      </div>
    </>
  );
}
