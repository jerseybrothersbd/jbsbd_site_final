// 'use client';

// import { useEffect, useMemo, useState } from 'react';
// import ProductCard from '@/components/ProductCard';

// export default function ProductsPage() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);

//   const ITEMS_PER_PAGE = 9;

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch('/api/products', {
//           cache: 'no-store',
//         });

//         const data = await res.json();

//         setProducts(data || []);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   const filteredProducts = useMemo(() => {
//     return products.filter((product) =>
//       product.name
//         ?.toLowerCase()
//         .includes(search.toLowerCase())
//     );
//   }, [products, search]);

//   const totalPages = Math.ceil(
//     filteredProducts.length / ITEMS_PER_PAGE
//   );

//   const paginatedProducts = filteredProducts.slice(
//     (page - 1) * ITEMS_PER_PAGE,
//     page * ITEMS_PER_PAGE
//   );

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-500">
//         Loading Products...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#f5f5f3]">
//       <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">

//         <div className="mb-10">
//           <h1 className="text-4xl font-semibold tracking-tight text-black">
//              Premium  Jerseys Collection
//           </h1>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">

//           {/* LEFT SIDEBAR */}

//           <div className="space-y-6">

//             <div className="bg-white border p-5">
//               <h2 className="text-lg font-semibold mb-4">
//                 Categories
//               </h2>

//               <div className="space-y-3 text-sm">

//                 <button className="block hover:text-black text-gray-600">
//                   All Jerseys
//                 </button>

//                 <button className="block text-gray-400 cursor-not-allowed">
//                   Club Jerseys (Coming Soon)
//                 </button>

//               </div>
//             </div>

//           </div>

//           {/* RIGHT CONTENT */}

//           <div>

//             {/* SEARCH */}

//             <div className="mb-8">
//               <input
//                 type="text"
//                 placeholder="Search jerseys..."
//                 value={search}
//                 onChange={(e) =>
//                   setSearch(e.target.value)
//                 }
//                 className="w-full bg-white border px-5 py-4 outline-none text-sm"
//               />
//             </div>

//             {/* PRODUCTS */}

//             <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

//               {paginatedProducts.map((product) => (
//                 <ProductCard
//                   key={product._id}
//                   product={product}
//                 />
//               ))}

//             </div>

//             {/* PAGINATION */}

//             {totalPages > 1 && (
//               <div className="flex justify-center gap-3 mt-14">

//                 {[...Array(totalPages)].map(
//                   (_, index) => (
//                     <button
//                       key={index}
//                       onClick={() =>
//                         setPage(index + 1)
//                       }
//                       className={`w-10 h-10 border text-sm ${
//                         page === index + 1
//                           ? 'bg-black text-white'
//                           : 'bg-white'
//                       }`}
//                     >
//                       {index + 1}
//                     </button>
//                   )
//                 )}

//               </div>
//             )}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }















// 'use client';

// import { useEffect, useMemo, useState } from 'react';
// import ProductCard from '@/components/ProductCard';

// export default function ProductsPage() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);

//   const ITEMS_PER_PAGE = 9;

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch('/api/products', {
//           cache: 'no-store',
//         });

//         const data = await res.json();
//         setProducts(data || []);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   const filteredProducts = useMemo(() => {
//     return products.filter((product) =>
//       product.name?.toLowerCase().includes(search.toLowerCase())
//     );
//   }, [products, search]);

//   const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
//   const paginatedProducts = filteredProducts.slice(
//     (page - 1) * ITEMS_PER_PAGE,
//     page * ITEMS_PER_PAGE
//   );

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm tracking-wide">
//         LOADING COLLECTION...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#fafaf8]">
//       <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        
//         {/* Header - আরও মার্জিত */}
//         <div className="mb-10 border-b border-gray-100 pb-6">
//           <h1 className="text-3xl md:text-4xl font-light tracking-wide text-gray-900">
//             Premium Jersey Collection
//           </h1>
//           <p className="text-gray-400 text-xs tracking-wide mt-2 font-light">
//             {filteredProducts.length} ITEMS AVAILABLE
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">

//           {/* LEFT SIDEBAR - সফট কালার */}
//           <div className="space-y-6">
//             <div className="border-b border-gray-100 pb-6">
//               <h2 className="text-xs font-medium tracking-wider text-gray-400 uppercase mb-4">
//                 Categories
//               </h2>
//               <div className="space-y-3 text-sm">
//                 <button className="block text-black  transition-colors duration-200 font-light">
//                   All Jerseys
//                 </button>
//                 <button className="block text-black cursor-not-allowed font-light">
//                   Club Jerseys (Coming Soon)
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT CONTENT */}
//           <div>

//             {/* SEARCH - সফট আন্ডারলাইন স্টাইল */}
//             <div className="mb-8">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search collection..."
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="w-full bg-transparent border-b border-gray-200 px-0 py-3 outline-none text-sm text-gray-700 placeholder:text-gray-300 focus:border-gray-400 transition-colors duration-200 font-light"
//                 />
//                 <svg 
//                   className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" 
//                   fill="none" 
//                   stroke="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//               </div>
//             </div>

//             {/* PRODUCTS GRID */}
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
//               {paginatedProducts.map((product) => (
//                 <ProductCard key={product._id} product={product} />
//               ))}
//             </div>

//             {/* PAGINATION - মিনিমালিস্ট */}
//             {totalPages > 1 && (
//               <div className="flex justify-center gap-2 mt-14">
//                 {[...Array(totalPages)].map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setPage(index + 1)}
//                     className={`w-10 h-10 text-sm transition-all duration-200 ${
//                       page === index + 1
//                         ? 'text-gray-900 font-medium'
//                         : 'text-gray-300 hover:text-gray-500'
//                     }`}
//                   >
//                     {index + 1}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }









'use client';

import { useEffect, useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [visibleItems, setVisibleItems] = useState(9); 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products', {
          cache: 'no-store',
        });

        const data = await res.json();
        setProducts(data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name?.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  
  const visibleProducts = filteredProducts.slice(0, visibleItems);
  
  
  const hasMore = visibleItems < filteredProducts.length;

  
  const handleViewMore = () => {
    setVisibleItems(prev => prev + 9);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm tracking-wide">
        LOADING COLLECTION...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        
        {/* Header */}
        <div className="mb-10 border-b border-gray-100 pb-6">
          <h1 className="text-3xl md:text-4xl font-light tracking-wide text-gray-900">
            Premium Jersey Collection
          </h1>
          <p className="text-gray-400 text-xs tracking-wide mt-2 font-light">
            {filteredProducts.length} ITEMS AVAILABLE
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">

          {/* LEFT SIDEBAR */}
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xs font-medium tracking-wider text-gray-400 uppercase mb-4">
                Categories
              </h2>
              <div className="space-y-3 text-sm">
                <button className="block text-black transition-colors duration-200 font-light">
                  All Jerseys
                </button>
                <button className="block text-black cursor-not-allowed font-light">
                  Club Jerseys (Coming Soon)
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* SEARCH */}
            <div className="mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleItems(9); 
                  }}
                  className="w-full bg-transparent border-b border-gray-200 px-0 py-3 outline-none text-sm text-gray-700 placeholder:text-gray-300 focus:border-gray-400 transition-colors duration-200 font-light"
                />
                <svg 
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* PRODUCTS GRID */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {visibleProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* VIEW MORE BUTTON  */}
            {hasMore && (
              <div className="flex justify-center mt-14">
                <button
                  onClick={handleViewMore}
                  className="group inline-flex items-center gap-2 text-black text-sm tracking-wide hover:opacity-60 transition-all duration-200"
                >
                  <span className="border-b border-black pb-0.5">VIEW MORE</span>
                  <svg 
                    className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-200" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
              </div>
            )}

         
            {!hasMore && filteredProducts.length > 0 && (
              <div className="text-center mt-14">
                <p className="text-gray-400 text-xs tracking-wide">
                  YOU'VE SEEN ALL {filteredProducts.length} ITEMS
                </p>
              </div>
            )}

           
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-400 text-sm tracking-wide">
                  NO PRODUCTS FOUND
                </p>
                <button
                  onClick={() => {
                    setSearch('');
                    setVisibleItems(9);
                  }}
                  className="mt-4 text-black text-xs tracking-wide border-b border-black pb-0.5"
                >
                  CLEAR SEARCH
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}