import React, { useState } from 'react';

const IMAGES = [
  {
    id: 1,
    category: 'showroom',
    title: 'Flagship Showroom Floor',
    alt: 'Bright showroom displaying smart devices and televisions',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDP3Twl5bQwnGn95RPbEfFviwZutK2KpHRZBSJ_NJ2kkPeWWQ_PDh9d82A0g4joV-YBczqZejAX0lSipgyHLf-ca8hZFofMdZsQRIvYznhWOakaCC0GPNcfFrJ4tQpiroBss4POFicXN67TMJJ9AhgXGqDJ-KdB_l1UfluJU9A60_IwErJ5OxTINb1YFz4jJuOVxCSkVfaMVXLZw0C5CQoraWrZdWQMwfEKSsQyc23pw78ggyl66ilKHKXg6f4PoUmyNE_DX_9dBQ'
  },
  {
    id: 2,
    category: 'furniture',
    title: 'Luxury Living Room Setup',
    alt: 'Plush beige sofa and glass coffee table',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwibIi2ng-mrvHs5N69RRXPHyJhXLvHdNFsHKyBXPZHZgpAuXVQ2dj7zvy1oSOKbQmCl9UffCx1gf-GLFp5-UcqTTFUHxmshD5HSf8mS-bft9iASiKRoCIW_A3-BhgnoODG2iJcZlfl9pZ1__dEFe1Fza54YsnksO6TEUOSxFYoiX-V4RiOgr3e2KgKnCEWLPEDbPha5N-aWcon_uFAHOPuiOPjgZvA6bNrI1A5LWcoNYOsYNofSnWT-A4M70hoIjZm9aMC5qsmw'
  },
  {
    id: 3,
    category: 'electronics',
    title: 'Smart Home Control Hub',
    alt: 'Smart hub showing interactive user dashboard',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4kzYksOAf1KspJ0kzjabuULu09h0FJkAFzDR1QZI85LJ1SCd2v_GsMBCgtvlTR24Ko-Hl0DaYPqeJ5Ykr9xP64V3HCuXm5bx6L9QMUZeLt7Qao1DnyediVqrcit-4NYFZK29_H9aXExgXtgi-9SDH_-fZnTljgO-8OCue3jj6F7rA7c01KsEhseFyfGltb4l3gCT0EBZS4qd7Xr8eo7qDnmFVTidBz-aGwCa43eJFy85HbpJ-oKfHdTe86MRnD8HvhY0mNcNoZA'
  },
  {
    id: 4,
    category: 'delivery',
    title: 'OLED TV Wall Mounting',
    alt: 'Service team installing a flat screen TV on the wall',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4kXSBUHhweTlZR_iKRVA4s1Egv5fpQQY_SmxUkmQzpnhsweGd7NXn_CTeG2IiWk5TVGYhK9ZkDydIRi4smXCdQL_sKbv0b6EnyfdKK7jGoN4MnH6GnKYvv2kAaNdSKhXUvtbAVyfAbUDU9xy7M_rj7ZeAKm8e4JsPzgYiDFKI-d_JQsjNh1gOL9Nv9CVeJmHcBNj6-E-7V8ithZLnHWULKJrPsi-nSYj62XRLb5oykWxlxYb9Kg2UGcXjT6LL665C3NJtFvxuJw'
  },
  {
    id: 5,
    category: 'furniture',
    title: 'Solid Oak Dining Room Showcase',
    alt: 'Oak dining table with upholstered grey chairs',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzw5SEz09hTeR4kkWhpeqZH7MZLNpICvdZU3m_GPaH386zKDizsSX5CwYv8XlXR2bfg-lReIERRol5k0pbAWbysUzwMWyZq7c49OipmCOFArWvB7cO3fjqf3CTOnwBO2nY-wrQvVAv6QW08T61n3kjjpH2-E2Za71EH6YUCMTyqsEpmRZfaEum3IEih36zx-Q6ZVjd15MsqhviV_qhQgOILINLwMbH84yVufK-wrHgLu_GDEVE3s_IhsK9Epgqqa0MQYmG5Sb7DQ'
  },
  {
    id: 6,
    category: 'showroom',
    title: 'Premium Home Appliance Aisle',
    alt: 'Stainless steel refrigerators aligned on display floor',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY2LByr1r8Ckv60ffiOoGauKcTzt-2u-paUuJcFcGAb8XuS_0kn8dYLwTfcPjE0Epf0duzPUmdcIqNJMw5hLI3kHz9NVA_6R3O-IorIOdtfyLphXb9S4dtYxoHeGYuZxeISAXWFoWxJcqlYXUItz9_7b2UgK3Neiz7yvLhB3kRTw2OSSDy7wjFVOmtjhYGEBtU86r6uTOrOPPiN8xf_zYCwAhQbif2-8Iqld9M1LDg_8zS5XYYhglVBP6fMQQAjOM4yDGs0A0i8g'
  }
];

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filters = [
    { id: 'all', label: 'All Spaces' },
    { id: 'showroom', label: 'Showroom Photos' },
    { id: 'electronics', label: 'Electronics Showcase' },
    { id: 'furniture', label: 'Furniture Collections' },
    { id: 'delivery', label: 'Deliveries & Delights' },
  ];

  const filteredImages = IMAGES.filter(
    img => selectedFilter === 'all' || img.category === selectedFilter
  );

  return (
    <div className="pt-24 pb-xl px-gutter max-w-container-max mx-auto mt-md animate-fade-in text-left">
      
      {/* Title Header */}
      <section className="text-center mb-xl">
        <span className="font-label-md text-label-md text-primary dark:text-inverse-primary uppercase tracking-wider">Showroom Visuals</span>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mt-sm font-bold">
          Visual Gallery
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-2">
          Explore our curated collection of premium electronics showrooms, bespoke furniture arrangements, and moments of customer delight.
        </p>
      </section>

      {/* Category Tabs */}
      <section className="mb-lg">
        <div className="flex overflow-x-auto no-scrollbar gap-sm justify-start md:justify-center py-xs border-b border-outline-variant/15">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className={`px-5 py-2.5 rounded-full font-label-md text-label-md border transition-all duration-200 whitespace-nowrap mb-2 ${
                selectedFilter === f.id
                  ? 'border-primary bg-primary text-on-primary shadow-sm'
                  : 'border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary dark:text-surface-variant dark:hover:text-inverse-primary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Image Grid */}
      <section>
        <div className="masonry-grid">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setLightboxImg(image)}
              className="masonry-item relative group rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer border border-outline-variant/10 animate-fade-in"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-on-background/0 group-hover:bg-on-background/25 backdrop-blur-[0px] group-hover:backdrop-blur-[2px] transition-all duration-300 flex flex-col justify-end p-sm opacity-0 group-hover:opacity-100">
                <div className="bg-surface/90 dark:bg-inverse-surface/90 backdrop-blur-md p-3 rounded-lg border border-white/20 flex justify-between items-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div>
                    <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block text-[10px]">{image.category}</span>
                    <span className="font-body-md text-body-md text-on-surface dark:text-white font-semibold">{image.title}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md">
                    <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal Overlay */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-[100] bg-on-background/90 dark:bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center p-md animate-fade-in"
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface/10 text-surface hover:bg-surface/20 transition-colors flex items-center justify-center backdrop-blur-md border border-white/10"
            title="Close Lightbox"
          >
            <span className="material-symbols-outlined text-[28px] text-white">close</span>
          </button>
          
          <div 
            className="max-w-4xl w-full max-h-[80vh] relative rounded-xl overflow-hidden shadow-2xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center text-white bg-on-background/50 dark:bg-black/55 backdrop-blur-md py-3 px-8 rounded-full border border-white/10">
              <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider block text-[10px]">{lightboxImg.category}</span>
              <h3 className="font-headline-sm text-headline-sm text-white font-semibold">{lightboxImg.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
