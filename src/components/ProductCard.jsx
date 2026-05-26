



'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ProductCard({
  product,
}) {
  const [hovered, setHovered] =
    useState(false);

  const [favorite, setFavorite] =
    useState(false);

  const firstImage =
    product?.images?.[0]?.url ||
    '/placeholder.png';

  const secondImage =
    product?.images?.[1]?.url ||
    firstImage;

  useEffect(() => {
    const favorites = JSON.parse(
      localStorage.getItem('favorites') ||
        '[]'
    );

    const exists = favorites.find(
      (item) => item._id === product._id
    );

    setFavorite(!!exists);
  }, [product]);

  const handleFavorite = (e) => {
    e.preventDefault();

    let favorites = JSON.parse(
      localStorage.getItem('favorites') ||
        '[]'
    );

    const exists = favorites.find(
      (item) => item._id === product._id
    );

    if (exists) {
      favorites = favorites.filter(
        (item) => item._id !== product._id
      );

      setFavorite(false);
    } else {
      favorites.push(product);

      setFavorite(true);
    }

    localStorage.setItem(
      'favorites',
      JSON.stringify(favorites)
    );

    window.dispatchEvent(
      new Event('favoritesUpdated')
    );
  };

  const handleAddToCart = (e) => {
    e.preventDefault();

    let cart = JSON.parse(
      localStorage.getItem('cart') || '[]'
    );

    const exists = cart.find(
      (item) => item._id === product._id
    );

    if (exists) {
      cart = cart.map((item) =>
        item._id === product._id
          ? {
              ...item,
              quantity:
                (item.quantity || 1) + 1,
            }
          : item
      );
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );

    window.dispatchEvent(
      new Event('cartUpdated')
    );

    alert('Added to cart');
  };

  return (
    <Link
      href={`/products/${product._id}`}
      className="group block"
    >
      <div
        onMouseEnter={() =>
          setHovered(true)
        }
        onMouseLeave={() =>
          setHovered(false)
        }
      >

        <div className="relative aspect-[4/5] overflow-hidden bg-[#f5f5f5]">

          <Image
            src={
              hovered
                ? secondImage
                : firstImage
            }
            alt={product.name}
            fill
             sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-all duration-500 group-hover:scale-[1.03]"
          />

          {/* Clean Icons - Black default, Red when selected */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">

            <button
              onClick={handleFavorite}
              className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-xl sm:text-2xl transition-none ${
                favorite
                  ? 'text-red-500'
                  : 'text-black'
              }`}
            >
              ♥
            </button>

            <button
              onClick={handleAddToCart}
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-xl sm:text-2xl text-black"
            >
              🛒
            </button>

          </div>

          {product.offerPrice > 0 && (
            <div className="absolute top-3 left-3 text-black text-[10px] tracking-wide px-2 py-1 font-medium">
              SALE
            </div>
          )}
        </div>

        <div className="p-4">

          <div className="flex items-start justify-between gap-3">

            <div className="flex-1">
              <h3 className="text-sm sm:text-[15px] font-medium text-black line-clamp-1">
                {product.name}
              </h3>

              <p className="text-[11px] text-gray-500 mt-1 uppercase">
                {product.teamName}
              </p>
            </div>

            <span className="text-[10px] text-gray-500 uppercase font-medium">
              {product.version}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-4">

            {product.offerPrice > 0 ? (
              <>
                <p className="font-semibold text-black text-sm sm:text-base">
                  ৳{product.offerPrice}
                </p>

                <p className="text-gray-400 line-through text-xs">
                  ৳{product.price}
                </p>
              </>
            ) : (
              <p className="font-semibold text-black text-sm sm:text-base">
                ৳{product.price}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}