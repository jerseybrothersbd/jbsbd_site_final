

"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailsPage() {
  const params = useParams();

  const [product, setProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("/placeholder.png");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showFaq, setShowFaq] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    rating: 5,
    comment: "",
  });

  // Refs for scrollable sections
  const bestSellingRef = useRef(null);
  const allCollectionRef = useRef(null);

  // Scroll functions
  const scrollLeft = (ref) => {
    if (ref.current) {
      ref.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = (ref) => {
    if (ref.current) {
      ref.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const [productRes, productsRes] = await Promise.all([
          fetch(`/api/products/${params.id}`),
          fetch("/api/products"),
        ]);

        const productData = await productRes.json();
        const productsData = await productsRes.json();

        setProduct(productData);
        setProducts(productsData || []);
        setSelectedImage(productData?.images?.[0]?.url || "/placeholder.png");
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    if (params?.id) {
      loadData();
    }
  }, [params?.id]);

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item._id === product._id);

    let updatedCart = [];

    if (exists) {
      updatedCart = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
    } else {
      updatedCart = [...cart, { ...product, quantity, selectedSize }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert("Added To Cart");
  };

  const handleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = favorites.find((item) => item._id === product._id);

    if (exists) {
      alert("Already Added To Favorite");
      return;
    }

    favorites.push(product);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert("Added To Favorite");
  };

  const handleAddReview = () => {
    if (!reviewForm.name || !reviewForm.comment) {
      alert("Please fill all fields");
      return;
    }

    const updatedProduct = {
      ...product,
      reviews: [...(product.reviews || []), reviewForm],
    };

    setProduct(updatedProduct);
    setReviewForm({ name: "", rating: 5, comment: "" });
    setShowReviewPopup(false);
    alert("Review Added");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm tracking-wide">
        LOADING PRODUCT...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm tracking-wide">
        PRODUCT NOT FOUND
      </div>
    );
  }

  return (
    <div className="bg-[#fafaf8] min-h-screen">
      {/* REVIEW POPUP */}
      {showReviewPopup && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-lg p-8 relative shadow-2xl">
            <button
              onClick={() => setShowReviewPopup(false)}
              className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-black transition-colors"
            >
              ×
            </button>
            <h2 className="text-2xl font-light tracking-wide mb-6">
              Add Review
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block mb-2 text-xs tracking-wide text-gray-500 uppercase">
                  Your Name
                </label>
                <input
                  type="text"
                  value={reviewForm.name}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, name: e.target.value })
                  }
                  className="w-full border-b border-gray-200 px-0 py-3 outline-none focus:border-black transition-colors bg-transparent"
                />
              </div>
              <div>
                <label className="block mb-2 text-xs tracking-wide text-gray-500 uppercase">
                  Rating
                </label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      rating: Number(e.target.value),
                    })
                  }
                  className="w-full border-b border-gray-200 px-0 py-3 outline-none focus:border-black transition-colors bg-transparent"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 text-xs tracking-wide text-gray-500 uppercase">
                  Comment
                </label>
                <textarea
                  rows="5"
                  value={reviewForm.comment}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, comment: e.target.value })
                  }
                  className="w-full border-b border-gray-200 px-0 py-3 outline-none focus:border-black transition-colors bg-transparent resize-none"
                />
              </div>
              <button
                onClick={handleAddReview}
                className="w-full bg-black text-white py-3 text-sm tracking-wide hover:bg-gray-800 transition-colors"
              >
                SUBMIT REVIEW
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* LEFT - IMAGE SECTION */}
          <div>
            <div className="bg-gray-50 overflow-hidden">
              <Image
                src={selectedImage}
                alt={product.name}
                width={1000}
                height={1000}
                priority
                className="w-full h-[550px] md:h-[650px] object-cover"
              />
            </div>
            <div className="flex gap-3 mt-4 overflow-x-auto scrollbar-hide">
              {product.images?.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image.url)}
                  className={`overflow-hidden transition-all duration-200 ${
                    selectedImage === image.url
                      ? "ring-2 ring-black ring-offset-2"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image.url}
                    alt="thumb"
                    width={100}
                    height={100}
                    className="w-[80px] h-[80px] object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT - PRODUCT INFO */}
          <div className="space-y-8">
            <div>
              <p className="uppercase tracking-[4px] text-[11px] text-gray-400 font-light">
                Premium Football Jersey
              </p>
              <h1 className="text-3xl md:text-4xl font-light tracking-wide text-black mt-3 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-xl ${star <= 4 ? "text-yellow-500" : "text-gray-200"}`}
                  >
                    ★
                  </span>
                ))}
                <span className="text-gray-400 text-xs ml-3 tracking-wide">
                  ({product.reviews?.length || 0} REVIEWS)
                </span>
              </div>
              <div className="flex items-center gap-4 mt-6">
                <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                  ৳{product.offerPrice || product.price}
                </h2>
                {product.offerPrice > 0 && (
                  <p className="text-lg text-gray-300 line-through">
                    ৳{product.price}
                  </p>
                )}
              </div>
              <p className="mt-4 text-gray-400 text-sm tracking-wide">
                Stock Available:{" "}
                <span className="text-black">{product.stock}</span>
              </p>
            </div>

            {/* SIZE */}
            <div>
              <h3 className="text-xs tracking-wide text-gray-400 uppercase mb-4">
                Select Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.availableSizes?.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2 text-sm tracking-wide transition-all duration-200 ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY */}
            <div>
              <h3 className="text-xs tracking-wide text-gray-400 uppercase mb-4">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
                  }
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 transition-colors text-lg"
                >
                  -
                </button>
                <span className="text-lg font-light w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 transition-colors text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="bg-black text-white px-8 py-3 text-xs tracking-wider hover:bg-gray-800 transition-colors"
              >
                BUY NOW
              </button>
              <button
                onClick={handleAddToCart}
                className="border border-gray-200 px-6 py-3 text-xs tracking-wider hover:border-black transition-colors"
              >
                CART
              </button>
              <button
                onClick={handleFavorite}
                className="border border-gray-200 px-4 py-3 text-lg hover:border-black transition-colors"
              >
                ♥
              </button>
            </div>

            {/* DESCRIPTION */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-xs tracking-wide text-gray-400 uppercase mb-3">
                Description
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            {/* FAQ */}
            <div className="border-t border-gray-100 pt-6">
              <button
                onClick={() => setShowFaq(!showFaq)}
                className="w-full flex items-center justify-between group"
              >
                <h3 className="text-xs tracking-wide text-gray-400 uppercase">
                  FAQ
                </h3>
                <span className="text-xl text-gray-400 group-hover:text-black transition-colors">
                  {showFaq ? "−" : "+"}
                </span>
              </button>
              {showFaq && (
                <div className="mt-5 space-y-4 text-gray-500 text-sm leading-relaxed">
                  <div>
                    <h4 className="font-medium text-black mb-1">
                      Is this original quality?
                    </h4>
                    <p className="font-light">
                      Yes. Premium export quality jersey.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-black mb-1">
                      Delivery time?
                    </h4>
                    <p className="font-light">Usually 2-5 working days.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-black mb-1">
                      Can I exchange size?
                    </h4>
                    <p className="font-light">Yes within 3 days.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <div className="mt-24 border-t border-gray-100 pt-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
            <div>
              <h2 className="text-2xl font-light tracking-wide">
                Customer Reviews
              </h2>
              <p className="text-gray-400 text-xs tracking-wide mt-1">
                REAL REVIEWS FROM BUYERS
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="flex items-center justify-end gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-yellow-500 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-gray-400 tracking-wide mt-1">
                  {product.reviews?.length || 0} REVIEWS
                </p>
              </div>
              <button
                onClick={() => setShowReviewPopup(true)}
                className="border border-gray-200 px-6 py-2 text-xs tracking-wider hover:border-black transition-colors"
              >
                ADD REVIEW
              </button>
            </div>
          </div>

          {product.reviews?.length > 0 ? (
            <div className="space-y-4">
              {product.reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-white p-6 border border-gray-100"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <h4 className="font-medium text-black">{review.name}</h4>
                      <p className="text-[10px] text-gray-400 tracking-wide mt-1">
                        VERIFIED PURCHASE
                      </p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-base ${star <= review.rating ? "text-yellow-500" : "text-gray-200"}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mt-4 font-light">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-gray-200 p-14 text-center bg-gray-50">
              <h3 className="text-lg font-light tracking-wide">
                No Reviews Yet
              </h3>
              <p className="text-gray-400 text-xs tracking-wide mt-2">
                Be the first to review this jersey
              </p>
            </div>
          )}
        </div>

        {/* BEST SELLING SECTION WITH BUTTONS */}
        {/* BEST SELLING SECTION WITH BUTTONS */}
        <div className="mt-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-light tracking-wide">Best Selling</h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollLeft(bestSellingRef)}
                className="w-10 h-10 border border-gray-200 hover:border-black transition-colors flex items-center justify-center"
              >
                ←
              </button>
              <button
                onClick={() => scrollRight(bestSellingRef)}
                className="w-10 h-10 border border-gray-200 hover:border-black transition-colors flex items-center justify-center"
              >
                →
              </button>
            </div>
          </div>
          <div
            ref={bestSellingRef}
            className="flex gap-5 overflow-x-hidden scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {products
              .filter((p) => p._id !== product._id)
              .slice(0, 10)
              .map((item) => (
                <div
                  key={item._id}
                  className="w-[200px] sm:w-[240px] md:w-[260px] lg:w-[280px] flex-shrink-0"
                >
                  <ProductCard product={item} />
                </div>
              ))}
          </div>
        </div>

        {/* ALL COLLECTION SECTION WITH BUTTONS */}
        <div className="mt-16 pb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-light tracking-wide">
              All Collection
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollLeft(allCollectionRef)}
                className="w-10 h-10 border border-gray-200 hover:border-black transition-colors flex items-center justify-center"
              >
                ←
              </button>
              <button
                onClick={() => scrollRight(allCollectionRef)}
                className="w-10 h-10 border border-gray-200 hover:border-black transition-colors flex items-center justify-center"
              >
                →
              </button>
            </div>
          </div>
          <div
            ref={allCollectionRef}
            className="flex gap-5 overflow-x-hidden scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {products.slice(0, 12).map((item) => (
              <div
                key={item._id}
                className="w-[200px] sm:w-[240px] md:w-[260px] lg:w-[280px] flex-shrink-0"
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
