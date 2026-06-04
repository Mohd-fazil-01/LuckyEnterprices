import React from 'react';

export default function SideFab({ setActiveTab, onOpenQuote }) {
  const actions = [
    {
      id: 'whatsapp',
      label: 'WhatsApp Support',
      icon: 'chat',
      color: 'bg-surface/80 dark:bg-inverse-surface/80 text-primary dark:text-inverse-primary border border-white/50 dark:border-white/10',
      action: () => window.open('https://wa.me/919876543210', '_blank'),
    },
    {
      id: 'call',
      label: 'Direct Call',
      icon: 'call',
      color: 'bg-surface/80 dark:bg-inverse-surface/80 text-primary dark:text-inverse-primary border border-white/50 dark:border-white/10',
      action: () => window.open('tel:+919876543210', '_self'),
    },
    {
      id: 'location',
      label: 'Store Location',
      icon: 'location_on',
      color: 'bg-surface/80 dark:bg-inverse-surface/80 text-primary dark:text-inverse-primary border border-white/50 dark:border-white/10',
      action: () => {
        setActiveTab('contact');
        setTimeout(() => {
          const mapElement = document.getElementById('showroom-map');
          if (mapElement) {
            mapElement.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      },
    },
  ];

  return (
    <aside className="fixed right-4 bottom-4 flex flex-col gap-xs z-50">
      <div className="flex flex-col gap-xs items-end bg-white/10 dark:bg-black/20 backdrop-blur-2xl border border-white/30 dark:border-white/10 rounded-[32px] p-2 shadow-lg">
        {actions.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            aria-label={item.label}
            className={`rounded-full p-3 hover:scale-110 transition-transform duration-200 group relative flex items-center justify-center shadow-sm w-12 h-12 ${item.color}`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="absolute right-[calc(100%+12px)] whitespace-nowrap bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
              {item.label}
            </span>
          </button>
        ))}

        {/* Main Get a Quote CTA */}
        <button
          onClick={onOpenQuote}
          aria-label="Get a Quote"
          className="mt-2 bg-primary text-on-primary rounded-full p-4 hover:scale-110 transition-transform duration-200 shadow-md group relative flex items-center justify-center w-14 h-14"
        >
          <span className="material-symbols-outlined star-filled text-white" style={{ fontVariationSettings: "'FILL' 1" }}>request_quote</span>
          <span className="absolute right-[calc(100%+12px)] whitespace-nowrap bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md font-bold">
            Get a Quote
          </span>
        </button>
      </div>
    </aside>
  );
}
