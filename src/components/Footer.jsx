import React from 'react';

export default function Footer({ setActiveTab }) {
  const handleLinkClick = (e, tabId) => {
    e.preventDefault();
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-on-background dark:bg-surface-container-lowest text-surface dark:text-on-surface border-t border-outline-variant/10 mt-auto">
      <div className="max-w-container-max mx-auto px-gutter py-lg grid grid-cols-1 md:grid-cols-4 gap-md md:gap-lg">
        {/* Brand Information */}
        <div className="flex flex-col gap-sm">
          <div className="font-headline-md text-headline-md font-bold tracking-tight text-white dark:text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined star-filled text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
            Lucky
          </div>
          <p className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 mt-2">
            India's Premier Smart Home Destination. Elevating living spaces with world-class electronics and furniture.
          </p>
        </div>

        {/* Collections Links */}
        <div className="flex flex-col gap-sm md:ml-auto">
          <h4 className="font-label-md text-label-md text-surface-bright dark:text-primary mb-2 uppercase tracking-wider">Collections</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a 
                href="#electronics" 
                onClick={(e) => handleLinkClick(e, 'products')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Electronics
              </a>
            </li>
            <li>
              <a 
                href="#furniture" 
                onClick={(e) => handleLinkClick(e, 'products')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Furniture
              </a>
            </li>
            <li>
              <a 
                href="#wedding" 
                onClick={(e) => handleLinkClick(e, 'wedding')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Wedding Packages
              </a>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div className="flex flex-col gap-sm md:ml-auto">
          <h4 className="font-label-md text-label-md text-surface-bright dark:text-primary mb-2 uppercase tracking-wider">Company</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a 
                href="#about" 
                onClick={(e) => handleLinkClick(e, 'home')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                About Us
              </a>
            </li>
            <li>
              <a 
                href="#brands" 
                onClick={(e) => handleLinkClick(e, 'brands')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Partner Brands
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Store Locator
              </a>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div className="flex flex-col gap-sm md:ml-auto">
          <h4 className="font-label-md text-label-md text-surface-bright dark:text-primary mb-2 uppercase tracking-wider">Support</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <a 
                href="#contact" 
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Contact Support
              </a>
            </li>
            <li>
              <a 
                href="#privacy" 
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a 
                href="#terms" 
                className="font-body-md text-body-md text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bottom Bar */}
      <div className="border-t border-surface-variant/10 py-6 px-gutter bg-black/10">
        <div className="max-w-container-max mx-auto text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body-md text-body-md text-surface-variant/60 dark:text-on-surface-variant/60">
            © 2026 Lucky Enterprises. All rights reserved. India's Premier Smart Home & Living Destination.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-surface-variant/80 dark:text-on-surface-variant/80 hover:text-surface-bright dark:hover:text-primary transition-colors">
              <span className="material-symbols-outlined">language</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
