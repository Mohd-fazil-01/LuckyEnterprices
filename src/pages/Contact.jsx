import React, { useState } from 'react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    inquiryType: 'Electronics Consultation',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }

    const msg = `Contact Request:
- Name: ${formData.firstName} ${formData.lastName}
- Email: ${formData.email}
- Type: ${formData.inquiryType}
- Message: ${formData.message}`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
    setFormSubmitted(true);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      inquiryType: 'Electronics Consultation',
      message: '',
    });
  };

  const openGoogleMaps = () => {
    window.open('https://maps.google.com/?q=123+Luxury+Avenue,+Tech+Park,+Mumbai,+India', '_blank');
  };

  return (
    <div className="pt-24 pb-xl px-gutter max-w-container-max mx-auto mt-md animate-fade-in text-left">
      {/* Page Header */}
      <section className="text-center mb-xl">
        <span className="font-label-md text-label-md text-primary dark:text-inverse-primary uppercase tracking-wider">Connect With Us</span>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mt-sm font-bold">
          Get in Touch
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-2">
          Experience India's premier smart home and luxury furniture destination. Our team is ready to assist you with inquiries, consultations, and post-purchase support.
        </p>
      </section>

      {/* Bento Grid Layout for Contact Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md items-start">
        {/* Contact Form (Left Side) */}
        <div className="lg:col-span-7 glass-panel rounded-xl p-md ambient-shadow border border-white/20">
          <h2 className="font-headline-sm text-headline-sm text-on-surface dark:text-white mb-md font-bold">Send us a message</h2>
          
          {formSubmitted ? (
            <div className="bg-primary/10 dark:bg-inverse-primary/10 text-primary dark:text-inverse-primary p-lg rounded-xl text-center space-y-sm">
              <span className="material-symbols-outlined text-[56px] animate-bounce">mark_email_read</span>
              <h3 className="font-headline-sm text-headline-sm font-bold">Inquiry Sent Successfully!</h3>
              <p className="font-body-md text-body-md">
                We have drafted a WhatsApp request with your form details. Our support representatives will call or text you shortly.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-2 text-sm underline font-semibold text-primary dark:text-inverse-primary"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="firstName">First name *</label>
                  <input
                    type="text"
                    name="firstName"
                    id="firstName"
                    required
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="lastName">Last name</label>
                  <input
                    type="text"
                    name="lastName"
                    id="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="email">Email address *</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="inquiryType">Inquiry Type</label>
                <select
                  name="inquiryType"
                  id="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm appearance-none"
                >
                  <option>Electronics Consultation</option>
                  <option>Furniture Inquiry</option>
                  <option>Wedding Package Details</option>
                  <option>Support &amp; Warranty</option>
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="message">Message *</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="4"
                  placeholder="How can we help you create your perfect space?"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-3.5 rounded-lg hover:opacity-90 transition-opacity mt-sm shadow-md font-semibold flex items-center justify-center gap-sm"
              >
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                Send Inquiry
              </button>
            </form>
          )}
        </div>

        {/* Contact Details & Map (Right Side) */}
        <div className="lg:col-span-5 flex flex-col gap-md">
          {/* Details Card */}
          <div className="bg-surface-container-lowest dark:bg-inverse-surface/10 rounded-xl p-md border border-outline-variant/10 ambient-shadow">
            <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white mb-md font-bold">Contact Details</h3>
            
            <div className="space-y-sm">
              <div className="flex items-start gap-sm group cursor-pointer hover:bg-surface-container-low dark:hover:bg-on-background/30 p-2 rounded-lg transition-colors">
                <div className="bg-primary/10 text-primary dark:text-inverse-primary p-2 rounded-full group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface dark:text-white font-semibold">Showroom Address</p>
                  <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">
                    123 Luxury Avenue, Tech Park Phase 2<br />Mumbai, Maharashtra 400001, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-sm group cursor-pointer hover:bg-surface-container-low dark:hover:bg-on-background/30 p-2 rounded-lg transition-colors">
                <div className="bg-primary/10 text-primary dark:text-inverse-primary p-2 rounded-full group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface dark:text-white font-semibold">Phone</p>
                  <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">
                    +91 98765 43210
                  </p>
                  <p className="font-body-md text-body-md text-xs text-outline leading-tight mt-0.5">
                    Mon-Sat, 9AM-8PM IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-sm group cursor-pointer hover:bg-surface-container-low dark:hover:bg-on-background/30 p-2 rounded-lg transition-colors">
                <div className="bg-primary/10 text-primary dark:text-inverse-primary p-2 rounded-full group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface dark:text-white font-semibold">Email</p>
                  <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80">
                    support@luckyenterprises.in
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-md flex gap-xs pt-2 border-t border-outline-variant/15">
              <a
                href="tel:+919876543210"
                className="flex-1 bg-surface-container-highest dark:bg-on-background/80 text-on-surface dark:text-white font-label-md text-label-md py-2 px-4 rounded-lg hover:bg-surface-dim dark:hover:bg-black transition-colors flex items-center justify-center gap-xs"
              >
                <span className="material-symbols-outlined text-sm">call</span> Call Now
              </a>
              <button
                onClick={openGoogleMaps}
                className="flex-1 border border-primary dark:border-inverse-primary text-primary dark:text-inverse-primary font-label-md text-label-md py-2 px-4 rounded-lg hover:bg-primary/5 dark:hover:bg-inverse-primary/5 transition-colors flex items-center justify-center gap-xs"
              >
                <span className="material-symbols-outlined text-sm">directions</span> Maps Directions
              </button>
            </div>
          </div>

          {/* Map Preview Container */}
          <div 
            id="showroom-map" 
            className="rounded-xl overflow-hidden ambient-shadow h-[250px] relative group border border-outline-variant/10 cursor-pointer"
            onClick={openGoogleMaps}
          >
            {/* Simulated Map Background */}
            <div 
              className="w-full h-full bg-surface-container-high relative overflow-hidden"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbaol4-gJc5C9gcvyAsIG1QwjBl6up1y-Gp9nI3dFu3qZvwkd3ch3W5ERYERnvzF7RC14pGZdnGXtLGPYDZnAiA9N1tKXX-3Wo2ek69yIUHsofAUOiT9egL7_XRiyY9hJrCcq8B_opl2J05uB9P4JovB9cLnI0dpFfMiL4njp33D2Zufmoks3n9fcFyc6ViOCxH7Zy45fAtOGPhEwCFAqsHKcsTAyWrD4mjRczyKbNcqKZv2wdWuqXv_zge8QU984_6MhM1sE-3A')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Glassmorphic Overlay on Hover */}
              <div className="absolute inset-0 bg-surface/40 dark:bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="bg-primary text-on-primary font-label-md text-label-md py-2.5 px-6 rounded-full shadow-lg flex items-center gap-xs font-semibold">
                  <span className="material-symbols-outlined text-sm">map</span> Open in Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
