import React, { useState } from 'react';

const PACKAGES = [
  {
    id: 'silver',
    name: 'Silver Essential Package',
    tier: 'Essential Comfort',
    price: 199000,
    savings: 35000,
    color: 'from-slate-300 to-slate-100 border-slate-300 text-slate-800 dark:text-slate-200',
    description: 'Perfect for newlyweds setting up their first home. Covers all essential appliances and core living comfort.',
    items: [
      { category: 'Televisions', detail: 'Samsung Full HD Smart TV 43"' },
      { category: 'Refrigerators', detail: 'Whirlpool Double Door Refrigerator 240L' },
      { category: 'Washing Machines', detail: 'LG Front Load Washing Machine 7kg' },
      { category: 'Sofa Sets', detail: 'Godrej Ergonomic 3-Seater Fabric Sofa' },
      { category: 'Beds & Bedrooms', detail: 'Godrej Solid Oak Queen Bed' },
    ]
  },
  {
    id: 'gold',
    name: 'Gold Premium Package',
    tier: 'Modern Luxury',
    price: 349000,
    savings: 65000,
    popular: true,
    color: 'from-amber-300 via-yellow-200 to-amber-100 border-amber-400 text-amber-900 dark:text-amber-100',
    description: 'Our most popular package. Features high-performance smart appliances and elegant lifestyle furniture designed to impress.',
    items: [
      { category: 'Televisions', detail: 'Samsung QLED 4K TV 55"' },
      { category: 'Refrigerators', detail: 'LG Side-by-Side Smart Refrigerator 500L' },
      { category: 'Washing Machines', detail: 'Bosch Intelligent i-DOS Front Load 8kg' },
      { category: 'Air Conditioners', detail: 'Daikin Inverter Split AC 1.5T' },
      { category: 'Sofa Sets', detail: 'Godrej Royal Velvet Sectional Sofa 5-Seater' },
      { category: 'Beds & Bedrooms', detail: 'Godrej Tufted King Bed with Storage' },
      { category: 'Dining Sets', detail: 'Godrej Solid Oak Dining Table & 4 Chairs' },
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum Smart Home Package',
    tier: 'Royal Smart Home',
    price: 599000,
    savings: 120000,
    color: 'from-indigo-300 via-purple-100 to-pink-200 border-indigo-300 text-indigo-950 dark:text-indigo-200',
    description: 'The ultimate luxury home setup. Edge-to-edge smart technology, state-of-the-art cinematic theater, and premium custom designer furniture.',
    items: [
      { category: 'Televisions', detail: 'Samsung OLED 4K Smart TV 65"' },
      { category: 'Refrigerators', detail: 'LG InstaView French Door Refrigerator 600L' },
      { category: 'Washing Machines', detail: 'Bosch Serie 8 Front Load 9kg (Whisper Quiet)' },
      { category: 'Air Conditioners', detail: 'Daikin Inverter Split AC 1.5T x 2 Units' },
      { category: 'Sofa Sets', detail: 'Godrej Luxury Sectional Sofa 7-Seater + Recliners' },
      { category: 'Beds & Bedrooms', detail: 'Godrej Tufted King Bed + Orthopedic Mattress' },
      { category: 'Dining Sets', detail: 'Godrej Premium Solid Oak Dining Table & 6 Chairs' },
      { category: 'Acoustics & Automation', detail: 'Premium Dolby Atmos Soundbar & Smart Control Hub' },
    ]
  }
];

export default function WeddingPackages() {
  const [selectedPkg, setSelectedPkg] = useState('gold');
  const [inquirySent, setInquirySent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    customizations: '',
  });

  const activePackage = PACKAGES.find(p => p.id === selectedPkg);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill out your Name and Phone Number.');
      return;
    }
    
    // Create WhatsApp text message
    const msg = `Wedding Package Inquiry:
- Package: ${activePackage.name}
- Name: ${formData.name}
- Phone: ${formData.phone}
- Marriage Date: ${formData.date || 'Not specified'}
- Customization Requests: ${formData.customizations || 'None'}`;
    
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
    setInquirySent(true);
  };

  return (
    <div className="pt-24 pb-xl px-gutter max-w-container-max mx-auto mt-md animate-fade-in text-left">
      {/* Page Header */}
      <section className="text-center mb-xl">
        <span className="font-label-md text-label-md text-primary dark:text-inverse-primary uppercase tracking-wider">Curated Collections</span>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mt-sm font-bold">
          Exclusive Wedding Packages
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-2">
          Furnish your dream home with matched sets. Get top-tier appliances and premium furniture bundled at significant savings. Include delivery, professional installation, and extended warranty.
        </p>
      </section>

      {/* Package Selection Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-md mb-xl">
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            onClick={() => setSelectedPkg(pkg.id)}
            className={`cursor-pointer rounded-xl p-md border-2 transition-all duration-300 relative flex flex-col justify-between hover:scale-[1.02] ${
              selectedPkg === pkg.id
                ? 'border-primary dark:border-inverse-primary bg-surface-container-high dark:bg-inverse-surface/25 shadow-lg'
                : 'border-outline-variant/35 bg-surface-container-lowest dark:bg-inverse-surface/10 hover:border-outline shadow-sm'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-white font-label-sm text-[11px] px-4 py-1 rounded-full uppercase tracking-wider font-bold shadow-md">
                Highly Recommended
              </div>
            )}
            
            <div className="space-y-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">{pkg.name}</h3>
                  <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">{pkg.tier}</span>
                </div>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">
                {pkg.description}
              </p>
            </div>

            <div className="mt-lg pt-md border-t border-outline-variant/20 space-y-xs">
              <div className="text-xs text-outline line-through">Regular Price: ₹{(pkg.price + pkg.savings).toLocaleString('en-IN')}</div>
              <div className="flex justify-between items-baseline">
                <span className="font-headline-md text-headline-md text-primary dark:text-inverse-primary font-bold">
                  ₹{pkg.price.toLocaleString('en-IN')}
                </span>
                <span className="bg-secondary/10 text-secondary dark:bg-secondary-container/20 dark:text-on-secondary-container font-label-sm text-label-sm px-2.5 py-1 rounded-full font-semibold">
                  Save ₹{pkg.savings.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Package Contents Details (Bento/Card view) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start mb-xl">
        {/* Left Side: Included Items Checklist */}
        <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-inverse-surface/15 rounded-xl p-lg soft-shadow border border-outline-variant/10">
          <div className="flex justify-between items-center mb-md border-b border-outline-variant/20 pb-xs">
            <h2 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-semibold">
              Included in {activePackage.tier}
            </h2>
            <span className="font-label-sm text-label-sm text-primary dark:text-inverse-primary font-bold">
              {activePackage.items.length} Products
            </span>
          </div>

          <div className="space-y-sm">
            {activePackage.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-sm p-3 bg-surface-container-low dark:bg-on-background/55 rounded-lg border border-outline-variant/5"
              >
                <div className="bg-primary/10 text-primary dark:text-inverse-primary p-1.5 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
                <div className="flex-grow">
                  <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block text-[10px] leading-tight">
                    {item.category}
                  </span>
                  <span className="font-body-md text-body-md text-on-surface dark:text-white font-semibold">
                    {item.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Core inclusions warning */}
          <div className="mt-md bg-surface-container-high dark:bg-on-background/30 p-sm rounded-lg flex gap-sm items-start">
            <span className="material-symbols-outlined text-primary dark:text-inverse-primary">info</span>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80 text-sm">
              <strong>Note:</strong> Delivery and professional installation are completely free within local municipal limits. Brand warranties apply on all appliances (up to 5 years).
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Inquiry Form */}
        <div className="lg:col-span-5 glass-panel rounded-xl p-lg ambient-shadow border border-white/20">
          <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white mb-sm font-semibold">
            Inquire About This Package
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-md">
            Interested in the <strong>{activePackage.name}</strong>? Fill out your details below to request details or customize items.
          </p>

          {inquirySent ? (
            <div className="bg-primary/15 dark:bg-inverse-primary/15 text-primary dark:text-inverse-primary p-md rounded-xl text-center space-y-sm">
              <span className="material-symbols-outlined text-[48px] animate-bounce">thumb_up</span>
              <h4 className="font-headline-sm text-headline-sm font-bold">Inquiry Sent Successfully!</h4>
              <p className="font-body-md text-body-md text-sm">
                We have prepared your WhatsApp draft. Our wedding coordinator will get in touch with you shortly.
              </p>
              <button
                onClick={() => setInquirySent(false)}
                className="mt-2 text-sm underline font-semibold text-primary dark:text-inverse-primary"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-sm">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="name">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="Rahul & Priya"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  placeholder="+91 98765 XXXXX"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="date">
                  Expected Wedding/Delivery Date (Optional)
                </label>
                <input
                  type="date"
                  name="date"
                  id="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="customizations">
                  Customization Requests (Optional)
                </label>
                <textarea
                  name="customizations"
                  id="customizations"
                  rows="3"
                  placeholder="e.g. Upgrade TV to 65 inch, Swap washing machine to Bosch..."
                  value={formData.customizations}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:opacity-90 transition-opacity mt-sm shadow-md flex items-center justify-center gap-sm font-semibold"
              >
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                WhatsApp Inquiry Draft
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
