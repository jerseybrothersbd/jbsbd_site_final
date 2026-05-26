'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function FeaturedJerseys() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const res = await fetch('/api/products', {
        cache: 'no-store',
      });
      const data = await res.json();
      setFeaturedProducts(data?.slice(0, 6) || []);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400 text-sm tracking-wide">
            LOADING FEATURED...
          </div>
        </div>
      </div>
    );
  }

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <div className="py-16 bg-white relative overflow-hidden">
      {/* প্রিমিয়াম ফেড ইফেক্ট */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-10"></div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10"></div>
      
      {/* সূক্ষ্ম ব্যাকগ্রাউন্ড প্যাটার্ন */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-black rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-black rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-0">
        {/* প্রিমিয়াম সেকশন হেডার */}
        <div className="text-center mb-12">
          <span className="text-[10px] text-gray-400 tracking-[0.2em] uppercase mb-2 block">
            Premium Collection
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-wide text-black mb-3">
            Featured Jerseys
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-black to-transparent mx-auto"></div>
          <p className="text-gray-400 text-xs tracking-wide mt-4 max-w-md mx-auto">
            Discover our most sought-after jersey collection, curated just for you
          </p>
        </div>

        {/* Products Grid - First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-10">
          {featuredProducts.slice(0, 3).map((product, index) => (
            <FeaturedCard key={product._id} product={product} index={index} />
          ))}
        </div>

        {/* Products Grid - Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-14">
          {featuredProducts.slice(3, 6).map((product, index) => (
            <FeaturedCard key={product._id} product={product} index={index + 3} />
          ))}
        </div>

        {/* প্রিমিয়াম ভিউ মোর বাটন */}
        <div className="text-center">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-black text-sm tracking-wide hover:tracking-wider transition-all duration-300"
          >
            <span className="border-b border-black pb-0.5">VIEW FULL COLLECTION</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

// প্রিমিয়াম ফিচার্ড প্রোডাক্ট কার্ড
function FeaturedCard({ product, index }) {
  const [hovered, setHovered] = useState(false);
  
  const firstImage = product?.images?.[0]?.url || '/placeholder.png';
  const secondImage = product?.images?.[1]?.url || firstImage;

  return (
    <Link href={`/products/${product._id}`} className="group block">
      <div
        className="transform transition-all duration-500 hover:-translate-y-1"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ইমেজ কন্টেইনার - সঠিক সাইজ */}
        <div className="relative flex justify-center mb-5">
          <div className="relative w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 lg:w-72 lg:h-96 overflow-hidden bg-[#f8f8f8] shadow-sm group-hover:shadow-xl transition-all duration-500">
            <Image
              src={hovered ? secondImage : firstImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, (max-width: 1024px) 256px, 288px"
              className="object-cover transition-all duration-700 group-hover:scale-105"
              priority={index < 3}
            />
            
            {/* প্রিমিয়াম ওভারলে */}
            <div className={`absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500`} />
            
            {/* SALE ব্যাজ */}
            {product.offerPrice > 0 && (
              <div className="absolute top-3 left-3 bg-black text-white text-[9px] tracking-[0.1em] px-2 py-1 font-medium uppercase z-10">
                SALE
              </div>
            )}
            
            {/* প্রিমিয়াম হোভার ইফেক্ট - ডিটেইলস বাটন */}
            <div className={`absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm text-white text-center py-2 text-[10px] tracking-wide uppercase transition-all duration-500 ${hovered ? 'translate-y-0' : 'translate-y-full'}`}>
              Quick View
            </div>
          </div>
        </div>

        {/* প্রিমিয়াম টেক্সট সেকশন */}
        <div className="text-center space-y-1.5">
          <h3 className="text-sm md:text-base font-light text-black hover:text-gray-600 transition-colors duration-200 line-clamp-1 tracking-wide">
            {product.name}
          </h3>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider">
            {product.teamName}
          </p>
          
          {/* প্রিমিয়াম ডিভাইডার */}
          <div className="flex justify-center">
            <div className="w-8 h-px bg-gray-200 group-hover:bg-black transition-all duration-300"></div>
          </div>
          
          <div className="flex items-center justify-center gap-2 pt-1">
            {product.offerPrice > 0 ? (
              <>
                <span className="font-light text-black text-sm md:text-base tracking-wide">
                  ৳{product.offerPrice}
                </span>
                <span className="text-gray-300 line-through text-xs">
                  ৳{product.price}
                </span>
              </>
            ) : (
              <span className="font-light text-black text-sm md:text-base tracking-wide">
                ৳{product.price}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}