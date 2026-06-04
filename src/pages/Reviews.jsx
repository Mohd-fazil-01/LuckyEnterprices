import React, { useState } from 'react';

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Priya Sharma',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0OgOw8JRk1n8tjUt7sMeQkOYpUUCojuzJ7ctVmcUMUCv4GEHNbJELZVm1dpmWAl2i9NCDvhWMmACWuqgHO0WdaBVdbkA38HO_CSk4Azt_wK_AL4fRsqHzyeH-W5bQcfM4DuTm6mGKPde5GB3QG9uZfPadM7WUOqhhRFWlV9lMo1OBbM7pppJG-oZPi4DeirpoMIAwn52fd9sSrEzAKKsJ1D43Gux9twBUi6ZoETBcEn59vO2y7t8aCqHtxduK4UiuT66mHEUhOg',
    verified: true,
    rating: 5,
    title: 'Exceptional Quality and Service',
    comment: 'We recently purchased a complete smart home theater setup and a custom sectional sofa from Lucky Enterprises for our new apartment in Mumbai. The entire process, from the showroom consultation to the final white-glove delivery, was flawless. The electronics integrate perfectly, and the furniture is incredibly comfortable while looking like a magazine spread.',
    tags: ['Home Theater', 'Furniture'],
    time: '2 days ago'
  },
  {
    id: 2,
    name: 'Arjun K.',
    avatar: null,
    verified: false,
    rating: 5,
    title: 'Stress-free wedding packages',
    comment: 'The wedding package we chose saved us so much hassle. Upgraded all our appliances at once. Highly recommend their curated collections. Outstanding value and swift delivery.',
    tags: ['Wedding Package Buyer'],
    time: '2 days ago'
  },
  {
    id: 3,
    name: 'Neha R.',
    avatar: null,
    verified: false,
    rating: 4,
    title: 'Great Selection of TVs',
    comment: 'Great selection of high-end TVs. Delivery was a bit delayed due to rain, but customer support kept me informed the whole time. Very professional staff and installation.',
    tags: ['Electronics'],
    time: '1 week ago'
  },
  {
    id: 4,
    name: 'Rahul D.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRar5I-27ibilBhJR1T4_5ubMiI384mKbveUUQOhKk_g7pkw7TO1LpgkNILRKktuJAC_8WCGQjKeTMGJXSY72sXDRxw1FxoiK-MXHSMK7pvKJ80oHJHlDkKLTIiVGnaZDdjfkLB6yFYVoU1QIiiH7FV05STNMer5yxh211pxPiScx1p3EKjstJ1DudEJdJDoClsEUUwgeGuFgx8GgLRY4nL07VjRI5vUfDxCqANrDPF8zltDbHYZQsbpY_nmm7o6qYdM_7oHXRdQ',
    verified: true,
    rating: 5,
    title: 'Transformed our living space',
    comment: 'The design team helped us pick pieces that perfectly fit our aesthetic. The quality is unmatched, and it feels like a completely new home. The OLED TV we bought looks stunning even when it\'s off.',
    tags: ['Verified Buyer', 'Interior Design'],
    time: '3 weeks ago'
  }
];

export default function Reviews() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    title: '',
    comment: '',
    category: 'General'
  });

  const handleRatingSelect = (rating) => {
    setNewReview(prev => ({ ...prev, rating }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.title || !newReview.comment) {
      alert('Please fill out all fields.');
      return;
    }

    const reviewToAdd = {
      id: Date.now(),
      name: newReview.name,
      avatar: null,
      verified: false,
      rating: newReview.rating,
      title: newReview.title,
      comment: newReview.comment,
      tags: [newReview.category],
      time: 'Just now'
    };

    setReviews(prev => [reviewToAdd, ...prev]);
    setIsModalOpen(false);
    // Reset form
    setNewReview({
      name: '',
      rating: 5,
      title: '',
      comment: '',
      category: 'General'
    });
  };

  return (
    <div className="pt-24 pb-xl px-gutter max-w-container-max mx-auto mt-md animate-fade-in text-left">
      
      {/* Page Header */}
      <section className="text-center mb-xl">
        <span className="font-label-md text-label-md text-primary dark:text-inverse-primary uppercase tracking-wider">Testimonials</span>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mt-sm font-bold">
          What Our Clients Say
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-2">
          Discover why thousands of homes across India trust Lucky Enterprises for premium electronics and luxurious designer furniture.
        </p>

        {/* Aggregate Ratings */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-xs sm:gap-md mt-md">
          <div className="flex gap-xs">
            <span className="material-symbols-outlined star-filled text-2xl">star</span>
            <span className="material-symbols-outlined star-filled text-2xl">star</span>
            <span className="material-symbols-outlined star-filled text-2xl">star</span>
            <span className="material-symbols-outlined star-filled text-2xl">star</span>
            <span className="material-symbols-outlined star-filled text-2xl">star_half</span>
          </div>
          <span className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mt-1 sm:mt-0">
            4.8 out of 5 based on 2,450+ reviews
          </span>
        </div>
      </section>

      {/* Bento Grid Layout for Reviews */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-md mb-xl">
        {reviews.map((review, index) => {
          const isFeatured = review.id === 1; // Prius Sharma card spans 8 columns
          const colSpan = isFeatured ? 'lg:col-span-8' : 'lg:col-span-4';
          const padding = isFeatured ? 'p-lg' : 'p-md';

          return (
            <article
              key={review.id}
              className={`col-span-1 ${colSpan} ${padding} bg-surface-container-lowest dark:bg-inverse-surface/10 rounded-xl border border-outline-variant/10 ambient-shadow flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between mb-md">
                  <div className="flex items-center gap-sm">
                    {review.avatar ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-variant">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary dark:bg-inverse-primary/20 dark:text-inverse-primary flex items-center justify-center font-label-md text-label-md font-bold">
                        {review.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div>
                      <h3 className="font-label-md text-label-md text-on-background font-bold">{review.name}</h3>
                      {review.verified && (
                        <p className="font-label-sm text-label-sm text-primary dark:text-inverse-primary flex items-center gap-0.5 mt-0.5 text-[10px]">
                          <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                          Verified Buyer
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-xs">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`material-symbols-outlined text-[18px] ${
                          i < review.rating ? 'star-filled' : 'text-outline-variant'
                        }`}
                      >
                        star
                      </span>
                    ))}
                  </div>
                </div>

                <h4 className="font-headline-sm text-headline-sm text-on-background font-semibold mb-xs">{review.title}</h4>
                <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-md">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex justify-between items-center mt-auto pt-sm border-t border-outline-variant/10">
                <div className="flex gap-xs flex-wrap">
                  {review.tags.map(t => (
                    <span key={t} className="bg-primary/5 dark:bg-inverse-primary/10 text-primary dark:text-inverse-primary px-3 py-1 rounded-full font-label-sm text-label-sm text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="font-label-sm text-label-sm text-outline text-[11px]">
                  {review.time}
                </span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Review CTA Section */}
      <section className="relative overflow-hidden rounded-xl bg-primary text-on-primary soft-shadow">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_40%)]"></div>
        <div className="relative z-10 p-lg md:p-xl text-center max-w-3xl mx-auto flex flex-col items-center space-y-sm">
          <span className="material-symbols-outlined text-4xl mb-sm" style={{ fontVariationSettings: "'FILL' 1" }}>rate_review</span>
          <h2 className="font-headline-md text-headline-md text-white font-bold">Share Your Lucky Experience</h2>
          <p className="font-body-md text-body-md text-on-primary/90 max-w-xl">
            Your feedback helps us continue to provide India's premier smart home experience. Leave a review and help others make informed decisions.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-surface text-primary font-label-md text-label-md px-8 py-3 rounded-lg hover:bg-surface-variant transition-colors shadow-sm inline-flex items-center gap-sm font-semibold"
          >
            Write a Review
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Review Submission Modal Overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-on-background/60 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-md animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-surface dark:bg-inverse-surface rounded-xl p-lg max-w-lg w-full shadow-2xl border border-outline-variant/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-md border-b border-outline-variant/20 pb-sm">
              <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">Write a Review</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface dark:text-surface-variant dark:hover:text-white p-1 rounded-full hover:bg-surface-container-high dark:hover:bg-on-background transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-sm">
              {/* Star Selection */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs">Rating</label>
                <div className="flex gap-sm">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRatingSelect(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <span
                        className={`material-symbols-outlined text-[32px] ${
                          star <= newReview.rating ? 'star-filled' : 'text-outline-variant'
                        }`}
                      >
                        star
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="rev-name">Your Name</label>
                <input
                  type="text"
                  name="name"
                  id="rev-name"
                  required
                  placeholder="e.g. John Doe"
                  value={newReview.name}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="rev-category">Category</label>
                <select
                  name="category"
                  id="rev-category"
                  value={newReview.category}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm appearance-none"
                >
                  <option>Electronics</option>
                  <option>Furniture</option>
                  <option>Wedding Packages</option>
                  <option>General</option>
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="rev-title">Review Title</label>
                <input
                  type="text"
                  name="title"
                  id="rev-title"
                  required
                  placeholder="e.g. Fantastic customer care!"
                  value={newReview.title}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant dark:text-surface-variant mb-xs" htmlFor="rev-comment">Comments</label>
                <textarea
                  name="comment"
                  id="rev-comment"
                  required
                  rows="4"
                  placeholder="Share details of your showroom visit or delivery installation..."
                  value={newReview.comment}
                  onChange={handleInputChange}
                  className="w-full bg-surface dark:bg-on-background border border-outline-variant rounded-lg px-3 py-2 text-on-surface dark:text-white focus:outline-none form-input-focus transition-colors text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:opacity-90 transition-opacity mt-sm shadow-md font-semibold"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
