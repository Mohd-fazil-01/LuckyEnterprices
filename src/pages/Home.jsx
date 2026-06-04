import React from 'react';

export default function Home({ setActiveTab }) {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="pt-32 pb-xl px-gutter hero-gradient min-h-[900px] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20">
          <img
            alt="Showroom background"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVXWDK1JWIhVxVLuIbtrQPyQ_z0br1xsHPIkUjShW7K9K_cPQZ6t3Y7_mtlZV3xv08Ngol2w3vrrsn2VnGjAsPdmI4ed6WQxYEbBFkbdimaCvwMW-dMLcXIdBosw2xiz7_3tDWfo3CsiCWDyGUCCwqw5tHqVUFatfQL2eeB3wU0PLJFh8XTDrY83fW-3qVmc25oAu6HdAaQNbs-WTMdbL1eGNWVssxezJl9y2RZY-OTcq8l3pBAUxfdkquxqYO8KXNhm9wKA-y8w"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent dark:from-background dark:via-background/95"></div>
        </div>

        <div className="max-w-container-max mx-auto relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
          {/* Hero Content */}
          <div className="space-y-lg text-left">
            <h1 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-background tracking-tight">
              Your Trusted Destination for <br />
              <span className="text-primary dark:text-inverse-primary gradient-text font-bold">Electronics &amp; Furniture</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Premium Appliances, Stylish Furniture &amp; Complete Home Solutions Under One Roof. Experience the perfect blend of technology and comfort.
            </p>
            <div className="flex flex-wrap gap-md pt-2">
              <button
                onClick={() => setActiveTab('products')}
                className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg hover:bg-primary-container transition-colors shadow-lg shadow-primary/20 dark:shadow-black/35"
              >
                Explore Products
              </button>
              <button
                onClick={() => setActiveTab('wedding')}
                className="border-[1.5px] border-primary text-primary dark:border-inverse-primary dark:text-inverse-primary font-label-md text-label-md px-8 py-4 rounded-lg hover:bg-primary/5 dark:hover:bg-inverse-primary/5 transition-colors"
              >
                Wedding Packages
              </button>
            </div>
          </div>

          {/* Hero Layered Visual Cluster */}
          <div className="hidden lg:block relative h-[600px] w-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 dark:bg-inverse-primary/5 rounded-full blur-3xl z-0"></div>
            
            {/* Layer 1: Smart TV (Float Top Right) */}
            <div className="glass-panel absolute right-0 top-10 p-sm rounded-xl z-20 animate-[bounce_6s_infinite] soft-shadow border border-white/40">
              <img
                alt="Smart TV Display"
                className="w-48 h-32 object-cover rounded-lg"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwdF05lFVVFFwy0AQgA7wOkSQvsESahk14Unjn6fYCSnjLnacdS75D14ZfawFQ8FATU3qayfIBpJbpTw5EU-eGWB9EQLDPDDOitHUx4tJa0HV0W2U7XSYTk6A53HW95QLd3jB_RHVPS93adSzJhaWZjA50W8LcBWYjMVSkNH9g7yBxUMmjf5o0HUfse78YSebcneqUekHZnoIPd4EKN_TwrV2YuqHhOxfkrz4KY1_6Yce3tehwR83Jmq102OruBCZ8uH_ugUrUbQ"
              />
              <div className="mt-2 text-center text-xs font-semibold text-on-surface dark:text-white">Smart TV Showcase</div>
            </div>

            {/* Layer 2: Designer Sofa (Float Bottom Left) */}
            <div className="glass-panel absolute left-6 bottom-16 p-sm rounded-xl z-20 animate-[bounce_8s_infinite] soft-shadow border border-white/40">
              <img
                alt="Plush Velvet Sofa"
                className="w-56 h-40 object-cover rounded-lg"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmpsQ6ExsHQVwqG-ZBU5QzZ7s1Ua0MDH1ElIGfAlWagfA-lMhHf_xN-yImRqv-y4HHqMSZ4IMIkaKeg--xhzwWJkrCsorhpCVJmiI1GqvC6W9bLIAiciyZppeRSyBpZHHD2mbMTCXXDHGIVGWQaImAlwKavaE7xFvU3jGPfydhhi1p4-I3sjXT_SqsN6n5BIwgtSnajkhlUT8ifm-sur0eM28HwCx_7Uq29eyPdDlMaDu_8WwaJVFoHJOeg9GZhReXhy04Y-D8Dg"
              />
              <div className="mt-2 text-center text-xs font-semibold text-on-surface dark:text-white">Premium Furniture</div>
            </div>

            {/* Center Main: Happy Family */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="p-2 bg-white/20 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
                <img
                  alt="Modern Family Lifestyle"
                  className="w-[380px] h-[380px] md:w-[420px] md:h-[420px] object-cover rounded-2xl soft-shadow"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6wUvOq771awGv4iNCpBmef4BtWyEPiI9UdVRy1dk4fv5kg8Ep8J3yXddysxDjelN5kW6AB0AKR0cqoSyf6qDAr17mKlfiAZn0Dk3s2iF6aI4b5SD3g1W4TfplaW882egDy8i9NEGg-XlEyzVCrhFro6_PCSX2LhK4OVq2yM3_Fj61LHXTedz26S2S59xv3-RIIs7SA7LA6zdZYWBMPADGSXBJf6ymkzqGKM_5_LlwZ7maW5xOL0gtylG-8Stio0IoPL_cNKfoGA"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Bento Grid (About Us highlights incorporated here) */}
      <section className="max-w-container-max mx-auto px-gutter py-xl">
        <div className="text-center mb-xl">
          <span className="font-label-md text-label-md text-primary dark:text-inverse-primary uppercase tracking-wider">Our Heritage</span>
          <h2 className="font-headline-md text-headline-md text-on-background mt-2">Redefining Modern Lifestyles</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-2">
            Established with a vision to deliver premium quality products and seamless tech integration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-md">
          {/* Main Info Box */}
          <div className="md:col-span-8 bg-surface-container-lowest dark:bg-inverse-surface/10 rounded-xl p-lg soft-shadow border border-outline-variant/15 flex flex-col justify-between text-left">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-fixed dark:bg-primary-container rounded-full text-primary dark:text-inverse-primary mb-md">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white mb-sm">The Showroom Legacy</h3>
              <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-md">
                Established with a vision to redefine home retail, Lucky Enterprises has grown from a specialized boutique into India's most comprehensive showroom for premium home solutions. We recognized a gap between high-end electronics and interior design, and built our foundation on bridging that divide.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">
                Today, our flagship showroom stands as a testament to curated quality, offering an immersive experience where cutting-edge technology seamlessly integrates with luxurious comfort.
              </p>
            </div>
            <div className="pt-6">
              <button 
                onClick={() => setActiveTab('contact')}
                className="text-primary dark:text-inverse-primary font-label-md text-label-md flex items-center gap-2 hover:opacity-85 transition-opacity"
              >
                Book a Showroom Consultation <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Stats Box 1 */}
          <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-lg flex flex-col justify-center items-center text-center soft-shadow">
            <span className="font-headline-xl text-headline-xl mb-xs font-bold">15+</span>
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary-fixed">Years of Excellence</span>
          </div>

          {/* Featured Image Box */}
          <div className="md:col-span-6 h-[400px] rounded-xl overflow-hidden relative soft-shadow group">
            <img
              alt="Premium retail showroom"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOHSpCIvq_sSca72p7jPIOSv_IisICj-dkYV48fU8m-DvZWse73keDqcFcxLpWR0gJiSMSdDaK8zleVObDoKT1jvwl4Drf8rreIVQxsYI4TZeU7IKktA1Os-t9qSwsCFV0dxfcgDdkwtTuKxNvp3ANVQ4KtlX-OFtTVkHPPI9CXDNCLDaefwT620eD6PLbfpZUe6QgYo4BRxEqyU3PUnffWbOVg_fGsyqIwwdpICDts7jP7_HVTP0kBataM8Ti1Z0aaN5ERAacKQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-md mx-md mb-md glass-panel rounded-lg text-left border border-white/20">
              <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white mb-xs">Showroom Experience</h3>
              <p className="font-label-sm text-label-sm text-on-surface-variant dark:text-surface-variant">Explore curated living spaces designed to inspire.</p>
            </div>
          </div>

          {/* Stats Box 2 & 3 */}
          <div className="md:col-span-6 grid grid-rows-2 gap-md text-left">
            <div className="bg-surface-container-highest dark:bg-inverse-surface/10 rounded-xl p-md flex items-center gap-md border border-outline-variant/10">
              <div className="w-16 h-16 bg-surface-container-lowest dark:bg-on-background rounded-full flex items-center justify-center text-primary dark:text-inverse-primary shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>handshake</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-semibold">50+ Brands</h4>
                <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">Authorized partnerships with global leaders.</p>
              </div>
            </div>
            <div className="bg-surface-container-highest dark:bg-inverse-surface/10 rounded-xl p-md flex items-center gap-md border border-outline-variant/10">
              <div className="w-16 h-16 bg-surface-container-lowest dark:bg-on-background rounded-full flex items-center justify-center text-primary dark:text-inverse-primary shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-semibold">Expert Consultation</h4>
                <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">Dedicated advisors for your smart home design.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Mission & Vision */}
      <section className="bg-on-background dark:bg-surface-container-lowest text-surface dark:text-on-surface py-xl px-gutter relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 dark:bg-inverse-primary/5 pointer-events-none"></div>
        <div className="max-w-container-max mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-xl text-left">
            <div className="space-y-md">
              <div className="inline-flex items-center gap-2 text-primary-fixed dark:text-primary font-label-md text-label-md uppercase tracking-wider">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>track_changes</span>
                Our Mission
              </div>
              <h2 className="font-headline-md text-headline-md text-white dark:text-on-surface">Elevating Everyday Living</h2>
              <p className="font-body-lg text-body-lg text-surface-variant/80 dark:text-on-surface-variant/80">
                To provide our customers with unparalleled access to the world's most innovative electronics and finest furniture, delivered with expert guidance and unwavering commitment to post-purchase support. We don't just sell products; we curate lifestyles.
              </p>
            </div>
            <div className="space-y-md">
              <div className="inline-flex items-center gap-2 text-primary-fixed dark:text-primary font-label-md text-label-md uppercase tracking-wider">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                Our Vision
              </div>
              <h2 className="font-headline-md text-headline-md text-white dark:text-on-surface">The Premier Home Destination</h2>
              <p className="font-body-lg text-body-lg text-surface-variant/80 dark:text-on-surface-variant/80">
                To be the undisputed leader in integrated home solutions across India, recognized for our curated selection, architectural integration of technology, and a shopping experience that defines modern luxury.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="max-w-container-max mx-auto px-gutter py-xl">
        <div className="bg-primary text-on-primary rounded-2xl p-lg md:p-xl text-center relative overflow-hidden soft-shadow">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-md">
            <span className="material-symbols-outlined text-[48px] text-white">volunteer_activism</span>
            <h2 className="font-headline-md text-headline-md text-white">Create Your Perfect Home Today</h2>
            <p className="font-body-md text-body-md text-on-primary/95 max-w-lg mx-auto">
              Combine smart home automation appliances with custom designer furniture. Inquire about customized wedding bundles and new-home specials.
            </p>
            <div className="pt-4 flex justify-center gap-md flex-wrap">
              <button 
                onClick={() => setActiveTab('products')}
                className="bg-surface text-primary font-label-md text-label-md px-8 py-3.5 rounded-lg hover:bg-surface-variant transition-colors shadow-md"
              >
                Browse Collections
              </button>
              <button 
                onClick={() => setActiveTab('contact')}
                className="bg-transparent border border-white text-white font-label-md text-label-md px-8 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
