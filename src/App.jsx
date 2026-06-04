import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SideFab from './components/SideFab';
import Home from './pages/Home';
import Products from './pages/Products';
import WeddingPackages from './pages/WeddingPackages';
import Brands from './pages/Brands';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Quote form state
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    email: '',
    productOfInterest: '',
    message: '',
  });

  const [quoteSuccess, setQuoteSuccess] = useState(false);

  // Sync scroll position on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open cart drawer immediately to show success
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId) {
          const newQty = item.quantity + amount;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.phone) {
      alert('Please fill out your Name and Phone Number.');
      return;
    }

    const msg = `Custom Quote Request:
- Name: ${quoteForm.name}
- Phone: ${quoteForm.phone}
- Email: ${quoteForm.email || 'Not provided'}
- Item of Interest: ${quoteForm.productOfInterest || 'General Inquiry'}
- Message: ${quoteForm.message}`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
    setQuoteSuccess(true);
    setTimeout(() => {
      setIsQuoteModalOpen(false);
      setQuoteSuccess(false);
      setQuoteForm({ name: '', phone: '', email: '', productOfInterest: '', message: '' });
    }, 2000);
  };

  const handleCartInquiry = () => {
    if (cart.length === 0) return;
    const itemsText = cart.map((item) => `- ${item.name} (${item.brand}) x ${item.quantity}`).join('\n');
    const msg = `Cart Purchase Inquiry:
I would like to inquire about availability and pricing for:
${itemsText}
Total Estimated Value: ₹${cartTotal.toLocaleString('en-IN')}`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Render active page component
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'products':
        return <Products addToCart={addToCart} />;
      case 'wedding':
        return <WeddingPackages />;
      case 'brands':
        return <Brands setActiveTab={setActiveTab} />;
      case 'gallery':
        return <Gallery />;
      case 'reviews':
        return <Reviews />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background transition-colors duration-300">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* Main Page Area */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Floating Side Communication Widgets */}
      <SideFab
        setActiveTab={setActiveTab}
        onOpenQuote={() => setIsQuoteModalOpen(true)}
      />

      {/* Footer Navigation */}
      <Footer setActiveTab={setActiveTab} />

      {/* Shopping Cart Sliding Side Drawer Overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[100] bg-on-background/50 backdrop-blur-sm flex justify-end animate-fade-in"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="w-[420px] max-w-full bg-surface dark:bg-inverse-surface h-full shadow-2xl p-md flex flex-col justify-between border-l border-outline-variant/10 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div>
              <div className="flex justify-between items-center mb-md border-b border-outline-variant/15 pb-sm">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary dark:text-inverse-primary">shopping_basket</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">Inquiry Cart</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-on-surface-variant hover:text-on-surface dark:text-surface-variant dark:hover:text-white p-1 rounded-full hover:bg-surface-container dark:hover:bg-on-background transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {/* Items List */}
              {cart.length > 0 ? (
                <div className="space-y-sm max-h-[60vh] overflow-y-auto pr-xs">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-sm p-sm bg-surface-container-low dark:bg-on-background/55 rounded-lg border border-outline-variant/10 relative"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-contain rounded-md bg-white p-1"
                      />
                      <div className="flex-grow pr-6">
                        <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider block text-[9px]">{item.brand}</span>
                        <h4 className="font-body-md text-body-md text-on-surface dark:text-white font-semibold line-clamp-1 leading-tight">{item.name}</h4>
                        <div className="flex justify-between items-center mt-1">
                          <span className="font-label-md text-label-md text-primary dark:text-inverse-primary font-bold">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          
                          {/* Quantity selector */}
                          <div className="flex items-center gap-1 bg-surface dark:bg-on-background border border-outline-variant rounded-md px-1.5 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-on-surface-variant hover:text-primary dark:hover:text-inverse-primary"
                            >
                              <span className="material-symbols-outlined text-sm">remove</span>
                            </button>
                            <span className="font-label-sm text-label-sm text-on-surface dark:text-white px-1 text-xs">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-on-surface-variant hover:text-primary dark:hover:text-inverse-primary"
                            >
                              <span className="material-symbols-outlined text-sm">add</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Remove item button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute top-2 right-2 text-outline-variant hover:text-error transition-colors"
                        title="Remove product"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <span className="material-symbols-outlined text-outline-variant text-[56px] mb-4">shopping_cart_off</span>
                  <h4 className="font-headline-sm text-headline-sm font-semibold text-on-surface-variant">Your Cart is Empty</h4>
                  <p className="font-body-md text-body-md text-sm text-on-surface-variant/80 mt-1">
                    Explore our electronics and furniture collections to add items for inquiries.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            {cart.length > 0 && (
              <div className="border-t border-outline-variant/15 pt-md mt-md space-y-sm">
                <div className="flex justify-between items-baseline">
                  <span className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant">Estimated Subtotal:</span>
                  <span className="font-headline-md text-headline-md text-primary dark:text-inverse-primary font-bold">
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-xs text-outline">
                  * Note: Quotes do not include localized promotional deals or wedding package discounts.
                </p>
                <button
                  onClick={handleCartInquiry}
                  className="w-full bg-primary text-on-primary font-label-md text-label-md py-3.5 rounded-lg hover:opacity-95 transition-opacity shadow-md flex items-center justify-center gap-sm font-semibold"
                >
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                  Submit WhatsApp Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global "Get a Quote" Modal Popup */}
      {isQuoteModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-on-background/60 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-md animate-fade-in"
          onClick={() => setIsQuoteModalOpen(false)}
        >
          <div
            className="bg-surface dark:bg-inverse-surface rounded-xl p-lg max-w-lg w-full shadow-2xl border border-outline-variant/15 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-md border-b border-outline-variant/20 pb-sm">
              <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary dark:text-inverse-primary" style={{ fontVariationSettings: "'FILL' 1" }}>request_quote</span>
                Request a Custom Quote
              </h3>
              <button
                onClick={() => setIsQuoteModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface dark:text-surface-variant dark:hover:text-white p-1 rounded-full hover:bg-surface-container dark:hover:bg-on-background transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {quoteSuccess ? (
              <div className="bg-primary/10 dark:bg-inverse-primary/10 text-primary dark:text-inverse-primary p-lg rounded-xl text-center space-y-sm">
                <span className="material-symbols-outlined text-[56px] animate-bounce">done_outline</span>
                <h4 className="font-headline-sm text-headline-sm font-bold">Quote Drafted Successfully!</h4>
                <p className="font-body-md text-body-md text-sm">
                  We are opening WhatsApp with your draft. Please send the message to initiate your custom quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-sm">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="q-name">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={quoteForm.name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="q-phone">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 XXXXX"
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="q-email">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. john@example.com"
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="q-product">Product / Service Interest</label>
                  <input
                    type="text"
                    placeholder="e.g. LG French Door Refrigerator & Velvet Sofa Set"
                    value={quoteForm.productOfInterest}
                    onChange={(e) => setQuoteForm({ ...quoteForm, productOfInterest: e.target.value })}
                    className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="q-msg">Inquiry Details</label>
                  <textarea
                    rows="3"
                    placeholder="Provide details such as room dimensions, delivery dates, or model upgrades..."
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary font-label-md text-label-md py-3.5 rounded-lg hover:opacity-90 transition-opacity mt-sm shadow-md font-semibold flex items-center justify-center gap-sm"
                >
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                  Submit Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
