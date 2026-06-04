import React, { useState } from 'react';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'OLED 4K Smart TV 65"',
    brand: 'Samsung',
    category: 'Televisions',
    type: 'electronics',
    price: 185000,
    rating: 4.9,
    description: 'Experience infinite contrast and cinematic colors with our latest AI-powered OLED processor.',
    tag: 'New Arrival',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBd8c9e-vLNM76QYkpiEf0ps_YTLMdTGEgDGJI0HwM1sZf8_uqrUOqd5ahk3wl6awGXuOMoMf0glpC5s_4RIS6gqH8AI0clROUPATD6nQYQrbSwwDSN4fQKka14fuoR7fnBKLjZLc589Uk83jbdtHygnix1CKJynSEsAIHBnUo9dYCpY8BdOglJ_cRXGa1y8qvhL9CIsFDgsQG3lRKupSA87D8RXKBPDsf66eqizE6GYZcUOSIVrCrZI5Hka8hpcNJUPkK7-_CKaw',
  },
  {
    id: 2,
    name: 'InstaView French Door Refrigerator',
    brand: 'LG',
    category: 'Refrigerators',
    type: 'electronics',
    price: 245000,
    rating: 4.8,
    description: 'Knock twice to see inside. Features seamless glass panel and advanced cooling technology.',
    tag: 'Best Seller',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCD4GFiX6uzVhOMc7ztfb3D1NXputqgr3TECrNUgvdYnrbnBIEjFe_eOYfXTpZN6aEtko2SUuwVfwt9xZFRP1AFHgnCyTXYVbAo_Q-VTq0pr9gIwUPJy5LOfh57qz2DZ6_CwQeRW54_G8py9CUH8QiYgur0ITp1Kzme-QFtYaPYxtAaZHBn4TgAhUGxoFMaGbXl5USR8oLCGftdUSDj2pWr8DinrbQrhQNFA7PE6qG5oJ6rK2Pe3jHOF5Y6j_a9kZSkl_n0LmEHA',
  },
  {
    id: 3,
    name: 'Series 8 Front Load Washing Machine',
    brand: 'Bosch',
    category: 'Washing Machines',
    type: 'electronics',
    price: 78000,
    rating: 4.7,
    description: 'Whisper-quiet operation with i-DOS automatic dosing system for perfect wash results.',
    tag: 'Limited Stock',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7KubSc7R43cGe9XpSxOuXc36T03Cs-r6frhxJPnM9PVF8Ozth3lhWDupCH3Bgj-ycbCJCtEkJvBIFSe-SrFgzxo9m0_kW5fE9gwhcEPNc8MGRXFH05dwAzY33ItmJ0PQygs16vhkexIKsyjzEAkyQiP9mlQ25UT1f8ZxyWKpojYx50CjyAsZsX35aUAxNdB8BNjNXeq-YI1KO44Cu0Xi5u5TPia3jABLdgS8-hXdGbNcWGjiLPN2YMtOHYNI_xJGWI12u0CWoBw',
  },
  {
    id: 4,
    name: 'Inverter Split AC 1.5T',
    brand: 'Daikin',
    category: 'Air Conditioners',
    type: 'electronics',
    price: 62000,
    rating: 4.8,
    description: 'Energy-efficient cooling with built-in air purifier and smart Wi-Fi controls.',
    tag: 'Hot Deal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4O2L2nnS3rDnPXJGoUycl1pl8UV1ueVPS-w-tTYU5EzKjapYBI1oon5mKShmIzfpugyTLcLj_l9KYmwVymhjI2gVr2eRChv-xvXa8s5OoBxpG9hPLmIDZ8jN75YA_c2A7auiOngdZvHqMGzKQWVpIxEsZDhF4H0Bn2BpVzJP2SytS2j75wozGjPNpsWNi-HIUgTet8KX-LQSacpCuHUJoF190xD60upOHIyvECNGEE_I_b0ACx9uUyYIJUoqT8Vy4pwhlKyLUNA',
  },
  {
    id: 5,
    name: 'Royal Velvet Sectional Sofa',
    brand: 'Godrej Interio',
    category: 'Sofas',
    type: 'furniture',
    price: 135000,
    rating: 4.9,
    description: 'A luxurious, plush velvet sofa in a rich, deep blue tone, designed for premium living spaces.',
    tag: 'Premium Collection',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmpsQ6ExsHQVwqG-ZBU5QzZ7s1Ua0MDH1ElIGfAlWagfA-lMhHf_xN-yImRqv-y4HHqMSZ4IMIkaKeg--xhzwWJkrCsorhpCVJmiI1GqvC6W9bLIAiciyZppeRSyBpZHHD2mbMTCXXDHGIVGWQaImAlwKavaE7xFvU3jGPfydhhi1p4-I3sjXT_SqsN6n5BIwgtSnajkhlUT8ifm-sur0eM28HwCx_7Uq29eyPdDlMaDu_8WwaJVFoHJOeg9GZhReXhy04Y-D8Dg',
  },
  {
    id: 6,
    name: 'Solid Oak Dining Table Set',
    brand: 'Godrej Interio',
    category: 'Dining Tables',
    type: 'furniture',
    price: 95000,
    rating: 4.7,
    description: 'Curated solid oak dining table surrounded by contemporary upholstered grey dining chairs.',
    tag: 'Popular',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzw5SEz09hTeR4kkWhpeqZH7MZLNpICvdZU3m_GPaH386zKDizsSX5CwYv8XlXR2bfg-lReIERRol5k0pbAWbysUzwMWyZq7c49OipmCOFArWvB7cO3fjqf3CTOnwBO2nY-wrQvVAv6QW08T61n3kjjpH2-E2Za71EH6YUCMTyqsEpmRZfaEum3IEih36zx-Q6ZVjd15MsqhviV_qhQgOILINLwMbH84yVufK-wrHgLu_GDEVE3s_IhsK9Epgqqa0MQYmG5Sb7DQ',
  },
  {
    id: 7,
    name: 'Classic Tufted King Bed',
    brand: 'Godrej Interio',
    category: 'Beds',
    type: 'furniture',
    price: 110000,
    rating: 4.8,
    description: 'Premium upholstered king bed with integrated hydraulic storage and custom headboard.',
    tag: 'New Arrival',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwibIi2ng-mrvHs5N69RRXPHyJhXLvHdNFsHKyBXPZHZgpAuXVQ2dj7zvy1oSOKbQmCl9UffCx1gf-GLFp5-UcqTTFUHxmshD5HSf8mS-bft9iASiKRoCIW_A3-BhgnoODG2iJcZlfl9pZ1__dEFe1Fza54YsnksO6TEUOSxFYoiX-V4RiOgr3e2KgKnCEWLPEDbPha5N-aWcon_uFAHOPuiOPjgZvA6bNrI1A5LWcoNYOsYNofSnWT-A4M70hoIjZm9aMC5qsmw',
  }
];

export default function Products({ addToCart }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All'); // 'All', 'electronics', 'furniture'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState({
    premium: true,
    value: true,
  });
  const [sortBy, setSortBy] = useState('Featured');

  const categories = [
    'All',
    'Air Conditioners',
    'Refrigerators',
    'Washing Machines',
    'Televisions',
    'Sofas',
    'Dining Tables',
    'Beds'
  ];

  const handleWhatsAppInquiry = (productName) => {
    const message = encodeURIComponent(`Hi, I'm interested in purchasing the "${productName}" from Lucky Enterprises. Can you share availability and discount offers?`);
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  const handleBrandCheckbox = (type) => {
    setSelectedBrandFilter(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  // Filter & Sort Logic
  const filteredProducts = products.filter(product => {
    // Search query check
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category check
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    // Type check (Electronics vs Furniture tabs)
    const matchesType = selectedType === 'All' || product.type === selectedType;

    // Brand grouping check
    const isPremiumBrand = ['Samsung', 'LG', 'Sony', 'Daikin', 'Bosch'].includes(product.brand);
    const matchesBrandGroup = (selectedBrandFilter.premium && isPremiumBrand) || 
                              (selectedBrandFilter.value && !isPremiumBrand);

    return matchesSearch && matchesCategory && matchesType && matchesBrandGroup;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') {
      return a.price - b.price;
    } else if (sortBy === 'Price: High to Low') {
      return b.price - a.price;
    } else if (sortBy === 'Rating') {
      return b.rating - a.rating;
    }
    // 'Featured' or default (by ID)
    return a.id - b.id;
  });

  return (
    <div className="pt-24 min-h-screen flex flex-col max-w-container-max mx-auto px-gutter pb-xl mt-md animate-fade-in">
      
      {/* Category Navigation Bar Tabs */}
      <div className="flex border-b border-outline-variant/30 mb-md gap-4">
        <button
          onClick={() => { setSelectedType('All'); setSelectedCategory('All'); }}
          className={`py-3 px-6 font-headline-sm text-headline-sm transition-all border-b-2 ${
            selectedType === 'All' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant'
          }`}
        >
          All Items
        </button>
        <button
          onClick={() => { setSelectedType('electronics'); setSelectedCategory('All'); }}
          className={`py-3 px-6 font-headline-sm text-headline-sm transition-all border-b-2 ${
            selectedType === 'electronics' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant'
          }`}
        >
          Smart Electronics
        </button>
        <button
          onClick={() => { setSelectedType('furniture'); setSelectedCategory('All'); }}
          className={`py-3 px-6 font-headline-sm text-headline-sm transition-all border-b-2 ${
            selectedType === 'furniture' ? 'border-primary text-primary font-bold' : 'border-transparent text-on-surface-variant'
          }`}
        >
          Luxury Furniture
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-xl">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 glass-panel rounded-xl p-md h-fit md:sticky md:top-32 text-left">
          <h2 className="font-headline-sm text-headline-sm text-on-background mb-lg font-bold">Filters</h2>
          
          {/* Search bar inside filters */}
          <div className="mb-lg">
            <label className="block font-label-md text-label-md text-primary mb-xs uppercase tracking-wider">Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg pl-3 pr-8 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
              />
              <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-on-surface-variant text-lg">search</span>
            </div>
          </div>

          {/* Categories Radio Group */}
          <div className="mb-lg">
            <h3 className="font-label-md text-label-md text-primary mb-sm uppercase tracking-wider">Categories</h3>
            <div className="space-y-sm">
              {categories.map((cat) => {
                // Filter categories shown based on selected type
                const matchesType = cat === 'All' || 
                  (selectedType === 'All') ||
                  (selectedType === 'electronics' && ['Air Conditioners', 'Refrigerators', 'Washing Machines', 'Televisions'].includes(cat)) ||
                  (selectedType === 'furniture' && ['Sofas', 'Dining Tables', 'Beds'].includes(cat));

                if (!matchesType) return null;

                return (
                  <label key={cat} className="flex items-center gap-sm cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="text-primary focus:ring-primary border-outline-variant"
                    />
                    <span className={`font-body-md text-body-md group-hover:text-primary dark:group-hover:text-inverse-primary transition-colors ${
                      selectedCategory === cat ? 'text-primary dark:text-inverse-primary font-semibold' : 'text-on-surface-variant'
                    }`}>
                      {cat === 'All' ? `All ${selectedType === 'All' ? 'Products' : selectedType === 'electronics' ? 'Electronics' : 'Furniture'}` : cat}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Brands Checklist */}
          <div>
            <h3 className="font-label-md text-label-md text-primary mb-sm uppercase tracking-wider">Brand Tiers</h3>
            <div className="space-y-sm">
              <label className="flex items-center gap-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBrandFilter.premium}
                  onChange={() => handleBrandCheckbox('premium')}
                  className="rounded text-primary focus:ring-primary border-outline-variant"
                />
                <span className="font-body-md text-body-md text-on-surface dark:text-white">Premium Tier Brands</span>
              </label>
              <label className="flex items-center gap-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBrandFilter.value}
                  onChange={() => handleBrandCheckbox('value')}
                  className="rounded text-primary focus:ring-primary border-outline-variant"
                />
                <span className="font-body-md text-body-md text-on-surface dark:text-white">Value Tier Brands</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-grow">
          {/* Grid Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-lg border-b border-outline-variant/30 pb-sm gap-4 text-left">
            <div>
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-xs font-bold">
                {selectedType === 'All' ? 'Exclusive Collections' : selectedType === 'electronics' ? 'Premium Smart Electronics' : 'Bespoke Luxury Furniture'}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Curated layouts for high-performance functionality and premium interior comfort.
              </p>
            </div>
            <div className="flex items-center gap-sm self-end">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none font-label-md text-label-md text-primary dark:text-inverse-primary focus:ring-0 cursor-pointer pr-8 py-0 focus:outline-none"
              >
                <option className="bg-surface dark:bg-inverse-surface">Featured</option>
                <option className="bg-surface dark:bg-inverse-surface">Rating</option>
                <option className="bg-surface dark:bg-inverse-surface">Price: Low to High</option>
                <option className="bg-surface dark:bg-inverse-surface">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid Cards */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="product-card bg-surface-container-lowest dark:bg-inverse-surface/10 rounded-xl overflow-hidden ambient-shadow flex flex-col relative group border border-outline-variant/10 text-left"
                >
                  {/* Floating Tag */}
                  {product.tag && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-primary/10 text-primary dark:bg-inverse-primary/15 dark:text-inverse-primary font-label-sm text-label-sm px-3 py-1 rounded-full border border-primary/20 backdrop-blur-md">
                        {product.tag}
                      </span>
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative w-full h-64 bg-surface-container-low dark:bg-on-background/45 p-md flex items-center justify-center overflow-hidden">
                    <img
                      alt={product.name}
                      className="object-contain w-full h-full mix-blend-multiply dark:mix-blend-normal transition-transform duration-500 group-hover:scale-105"
                      src={product.image}
                    />
                  </div>

                  {/* Product Details */}
                  <div className="p-md flex flex-col flex-grow">
                    <div className="mb-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">{product.brand}</span>
                        <div className="flex items-center gap-xs">
                          <span className="material-symbols-outlined star-filled text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold dark:text-white">{product.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-background mt-1 line-clamp-1 font-semibold">{product.name}</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-lg flex-grow line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-4 border-t border-outline-variant/15 pt-3">
                      <span className="font-headline-sm text-headline-sm text-primary dark:text-inverse-primary font-bold">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-primary/10 dark:bg-inverse-primary/20 text-primary dark:text-inverse-primary hover:bg-primary hover:text-white dark:hover:bg-inverse-primary dark:hover:text-on-background p-2 rounded-lg transition-colors flex items-center justify-center"
                        title="Add to Shopping Cart Inquiry"
                      >
                        <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                      </button>
                    </div>

                    {/* Inquiry CTA */}
                    <button
                      onClick={() => handleWhatsAppInquiry(product.name)}
                      className="w-full bg-surface-container dark:bg-on-background hover:bg-primary-container dark:hover:bg-primary text-primary dark:text-inverse-primary hover:text-on-primary font-label-md text-label-md py-3 px-4 rounded-lg flex items-center justify-center gap-sm transition-all duration-300 border border-primary/10 dark:border-white/5 hover:border-transparent"
                    >
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                      WhatsApp Inquiry
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-surface-container-low dark:bg-inverse-surface/5 rounded-xl border border-outline-variant/15">
              <span className="material-symbols-outlined text-outline text-[60px] mb-4">search_off</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">No Products Found</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">Try relaxing your search terms or checkboxes.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
