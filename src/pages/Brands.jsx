import React from 'react';

const BRAND_LIST = [
  {
    id: 'lg',
    name: 'LG',
    slogan: "Life's Good",
    description: "Experience the pinnacle of home entertainment and smart appliances. LG's OLED technology and intelligent home solutions redefine modern living with unmatched clarity and efficiency.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcGLdcsbLOH87GrXf-jRdsmgvy3XGtSiLpdRNuAiN6CqzCRXI3DU2nCQHIOR7zXHzTyWGPs_pGp9dEkylw244RRiBj-2RceNgepb_W3SkbaRqZrxU0jYaExN2KkXJDvM2VzsDWP9ess1uvjij3LCWGC41td9wHV6nkg01E-euyRRQV3YBxRspxqvBP7IroSFnR6ERNZ0ZcOJVKFnhr277pFeoUx8pp561GuuDrK1TaN1Zf-kx0nYbeD822dwY0UOA7gO6dtP9rmw',
  },
  {
    id: 'samsung',
    name: 'SAMSUNG',
    slogan: 'Bespoke Innovation',
    description: 'Seamlessly blend technology into your personal style. From QLED displays to customizable Bespoke appliances, Samsung offers connected ecosystems tailored to your unique home.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6ENomcUSZZ86-yqJ_qTC2osEivLrUUC1MjoYNI9RBGrf6yTq9uzmtpO46XJd6T4RIM-g5JQXSAFj46vuXP8czje5Y7nwR5pvQjUL4hiTOAm5rRjoE-fkiPCJS_wgfOjqjWMkoyyZ0jNeHXPS6E6UYaiCsqDGoEQFxeTc0UrPl0DyaO7XGAvTHlhHQL7B4wYfVOcoQtRdF7eBpXo7JOI9n8Rd2a9yEAuTK6sj52OPticpk3cTHlgHc05bq6gefqpAGnX3ao1i19A',
  },
  {
    id: 'whirlpool',
    name: 'Whirlpool',
    slogan: 'Everyday Care',
    description: "Trust in durability and intuitive design. Whirlpool's advanced laundry and kitchen appliances are engineered to simplify your chores and elevate your domestic routine.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyE5G015urMZk7kIQWRmi7mlurUgXlLSlQ83rd3dwi_QVZ07ATZ-5ztiPYMkJHFIKkZqB9_yTFHX1RPLzOWOhKH2VonknIOS4qPewVnkASQaqkk-Yd1EEtuG0hGKnMVIiO9pohCIP5EdrGxnfxPC8wMCu2jkuR-_45Nd4l2KwXBxSFsN0G7nLIvO-j9k2gPJIzXpomx2QKTdTndvmaB5dYANr9eOqpYnwGWQblNMYJ8RYzz-VwuOEFPhesAxMH93_X8tMrZx_48g',
  },
  {
    id: 'sony',
    name: 'SONY',
    slogan: 'Cinematic Brilliance',
    description: "Immerse yourself in breathtaking audio and visual fidelity. Sony's premium home theater systems and Bravia displays bring the director's true vision into your living room.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDr_SbLxMctOPIA12815HVTc9N7TX2XKsH1I8UqWt37uudKV9JGnJnBSRIrDsS8Tr0SL2U0Yi0hy0elEYS7-qoCzCexg4UyWu5l_KyXRrZPr2MhUqTHiXZ6ddBivWu7At4FOhGBMYJQhYJQ5EY81vndWMBUVLCBNfnDaHn94WtFNGvLA7J9fbUQzZGl5ntFZ7qIwsc8FnEBEPZLgKKdlQ-GmRK__Aau4AkaGXLXDK-WY0Gb92aMMIQokVwkIhqJjkIXZkZluBH1Eg',
  },
  {
    id: 'godrej',
    name: 'Godrej Interio',
    slogan: 'Crafted Spaces',
    description: 'Transform your house into a haven with India\'s most trusted furniture brand. Experience ergonomic designs and contemporary aesthetics tailored for modern Indian homes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCJk_IOY3q5ThKsC3PHeD46rEhllVE6MNx6iL5l-YimWYln1zhL4qjAiItT7-6cyf-gE--IeZIAAdyv3XLz_8vipb0NXBKR-a57pFiDBTnthmZCpHK_RTSU_jT21U7S5F5zpVw_Z3Dp1y7j3EpxY4eki2AiUSFrik0gt3Lmr97mTvcoL63bB8_29xd9RcygEDBjcV6nzJKsdMTOhxDoKhkWdjvnXvYIXM7pJQjdIyNa04AcBsvVK2qpZSpsygSELIRhBxqjw_bVw',
  }
];

export default function Brands({ setActiveTab }) {
  return (
    <div className="pt-24 min-h-screen flex flex-col pb-xl animate-fade-in text-left">
      {/* Hero Header */}
      <section className="relative py-xl px-gutter overflow-hidden bg-surface-container-lowest dark:bg-inverse-surface/10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/20 to-transparent pointer-events-none"></div>
        <div className="max-w-container-max mx-auto text-center relative z-10">
          <h1 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-background mb-sm font-bold">
            Our Premium Partners
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Discover unparalleled innovation and timeless design through our curated selection of the world's most trusted brands in electronics and luxury living.
          </p>
        </div>
      </section>

      {/* Brands Cards Grid */}
      <section className="py-xl px-gutter max-w-container-max mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md lg:gap-lg">
          {BRAND_LIST.map((brand) => (
            <article 
              key={brand.id} 
              className="bg-surface-container-lowest dark:bg-inverse-surface/10 rounded-xl overflow-hidden ambient-shadow flex flex-col group transition-transform duration-300 hover:-translate-y-2 border border-surface-container-high dark:border-outline-variant/15"
            >
              <div className="aspect-[4/3] bg-surface-container-low dark:bg-on-background/30 relative overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={brand.image}
                  alt={`${brand.name} showroom layout`}
                />
                <div className="absolute top-4 left-4 bg-surface/90 dark:bg-inverse-surface/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/50 dark:border-white/10 shadow-sm flex items-center gap-2">
                  <span className="font-headline-sm text-headline-sm text-primary dark:text-inverse-primary tracking-tighter font-semibold">
                    {brand.name}
                  </span>
                </div>
              </div>
              
              <div className="p-lg flex flex-col flex-grow">
                <h2 className="font-headline-sm text-headline-sm text-on-surface dark:text-white mb-2 font-bold">
                  {brand.slogan}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-6 flex-grow">
                  {brand.description}
                </p>
                <button
                  onClick={() => setActiveTab('products')}
                  className="inline-flex items-center gap-xs font-label-md text-label-md text-primary dark:text-inverse-primary hover:text-primary-container dark:hover:text-white transition-colors group-hover:underline w-fit"
                >
                  Explore Collection 
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
