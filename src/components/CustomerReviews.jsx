'use client';
import { useEffect, useState } from 'react';

// ফেইক রিভিউ ডাটা (যতক্ষণ পর্যন্ত ডাটাবেসে রিভিউ না আছে)
const fakeReviews = [
  {
    _id: 'fake1',
    userName: 'Md. Rahman',
    rating: 5,
    comment: 'Absolutely amazing quality! The fabric feels premium and the fit is perfect. Highly recommend!',
    createdAt: new Date('2026-05-20'),
    productName: 'Manchester United Home Jersey'
  },
  {
    _id: 'fake2',
    userName: 'Sarah Ahmed',
    rating: 5,
    comment: 'Best jersey store in Bangladesh. Quick delivery and authentic products. Will buy again!',
    createdAt: new Date('2026-05-18'),
    productName: 'Real Madrid Away Jersey'
  },
  {
    _id: 'fake3',
    userName: 'Tanvir Hasan',
    rating: 4,
    comment: 'Great product! The stitching is perfect and colors are vibrant. Slightly delayed delivery but worth the wait.',
    createdAt: new Date('2026-05-15'),
    productName: 'Brazil National Team Jersey'
  },
  {
    _id: 'fake4',
    userName: 'Nusrat Jahan',
    rating: 5,
    comment: 'My husband loved this jersey! Excellent customer service and authentic product.',
    createdAt: new Date('2026-05-12'),
    productName: 'Argentina Messi Jersey'
  },
  {
    _id: 'fake5',
    userName: 'Rakib Khan',
    rating: 5,
    comment: 'Top notch quality! The material is breathable and comfortable. Will order again.',
    createdAt: new Date('2026-05-10'),
    productName: 'PSG Home Jersey'
  }
];

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      // প্রথমে ডাটাবেস থেকে রিভিউ আনার চেষ্টা
      const res = await fetch('/api/reviews', {
        cache: 'no-store',
      });
      
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          setReviews(data);
        } else {
          // ডাটাবেসে রিভিউ না থাকলে ফেইক ডাটা দেখাবে
          setReviews(fakeReviews);
        }
      } else {
        // API না থাকলে ফেইক ডাটা দেখাবে
        setReviews(fakeReviews);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviews(fakeReviews);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 bg-[#fafaf8]">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400 text-sm tracking-wide">
            LOADING REVIEWS...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 md:py-20 bg-[#fafaf8]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-light tracking-wide text-black mb-3">
            Customer Reviews
          </h2>
          <div className="w-12 h-0.5 bg-black mx-auto"></div>
          <p className="text-gray-400 text-xs tracking-wide mt-4">
            WHAT OUR CUSTOMERS SAY ABOUT US
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>

        {/* Rating Summary */}
        <div className="text-center mt-12 pt-8 border-t border-gray-100">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[1,2,3,4,5].map((star) => (
              <svg key={star} className="w-4 h-4 text-black fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <p className="text-sm text-gray-600 font-medium">
            Based on  customer reviews
          </p>
        </div>
      </div>
    </div>
  );
}

// রিভিউ কার্ড কম্পোনেন্ট
function ReviewCard({ review }) {
  // রেটিং এর জন্য স্টার জেনারেট
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-3.5 h-3.5 ${
          i < rating ? 'text-black fill-current' : 'text-gray-200 fill-current'
        }`}
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ));
  };

  return (
    <div className="bg-white p-6 hover:shadow-lg transition-shadow duration-300">
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {renderStars(review.rating)}
      </div>
      
      {/* Review Text */}
      <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4">
        "{review.comment}"
      </p>
      
      {/* Customer Info */}
      <div className="border-t border-gray-100 pt-4 mt-2">
        <p className="font-medium text-black text-sm">
          {review.userName}
        </p>
        <p className="text-gray-400 text-xs mt-1">
          {review.productName}
        </p>
        <p className="text-gray-300 text-xs mt-2">
          {new Date(review.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>
    </div>
  );
}