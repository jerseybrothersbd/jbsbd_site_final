


// 'use client';

// import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { useSearchParams } from 'next/navigation';

// export default function ProfilePage() {
//   const params = useSearchParams();

//   const activeTab =
//     params.get('tab') || 'favorites';

//   const [favorites, setFavorites] =
//     useState([]);

//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     setFavorites(
//       JSON.parse(
//         localStorage.getItem(
//           'favorites'
//         ) || '[]'
//       )
//     );

//     setCart(
//       JSON.parse(
//         localStorage.getItem('cart') ||
//           '[]'
//       )
//     );
//   }, []);

//   const items =
//     activeTab === 'cart'
//       ? cart
//       : favorites;

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-10">

//       <div className="flex gap-3 mb-8">

//         <Link
//           href="/profile?tab=favorites"
//           className={`px-5 py-2 border ${
//             activeTab === 'favorites'
//               ? 'bg-black text-white'
//               : ''
//           }`}
//         >
//           Favorites
//         </Link>

//         <Link
//           href="/profile?tab=cart"
//           className={`px-5 py-2 border ${
//             activeTab === 'cart'
//               ? 'bg-black text-white'
//               : ''
//           }`}
//         >
//           Cart
//         </Link>

//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

//         {items.map((item) => (
//           <div
//             key={item._id}
//             className="border bg-white"
//           >

//             <Image
//               src={
//                 item.images?.[0]?.url ||
//                 '/placeholder.png'
//               }
//               alt={item.name}
//               width={500}
//               height={500}
//               className="w-full aspect-[4/5] object-cover"
//             />

//             <div className="p-4">

//               <h3 className="font-medium">
//                 {item.name}
//               </h3>

//               <p className="mt-2">
//                 ৳
//                 {item.offerPrice ||
//                   item.price}
//               </p>

//               {activeTab === 'cart' && (
//                 <p className="text-sm text-gray-500 mt-1">
//                   Quantity:{' '}
//                   {item.quantity || 1}
//                 </p>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

export default function ProfilePage() {
  const params = useSearchParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const activeTab = params.get('tab') || 'favorites';
  
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSingleBuyPopup, setShowSingleBuyPopup] = useState(false);
  const [singleItem, setSingleItem] = useState(null);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: session?.user?.name || '',
    phone: '',
    phone2: '',
    district: '',
    thana: '',
    address: '',
    note: '',
    paymentMethod: 'cod'
  });
  
  // লগইন চেক - সাইনআউট করলে রিডাইরেক্ট
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?redirect=/profile');
    }
  }, [status, router]);
  
  // বাংলাদেশের জেলাগুলো
  const districts = [
    'Dhaka', 'Chattogram', 'Rajshahi', 'Khulna', 
    'Barishal', 'Sylhet', 'Rangpur', 'Mymensingh'
  ];

  useEffect(() => {
    // লোড ডাটা
    setFavorites(JSON.parse(localStorage.getItem('favorites') || '[]'));
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
    setOrders(JSON.parse(localStorage.getItem('orders') || '[]'));
  }, []);

  // লোডিং স্টেট
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafaf8]">
        <div className="text-gray-400 text-sm tracking-wide">LOADING...</div>
      </div>
    );
  }

  // লগইন না থাকলে কিছু দেখাবে না (রিডাইরেক্ট হবে)
  if (status !== 'authenticated') {
    return null;
  }

  // আইটেম সিলেক্ট/ডিসিলেক্ট
  const toggleSelect = (itemId) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // সব সিলেক্ট/আনসিলেক্ট
  const toggleSelectAll = () => {
    const items = activeTab === 'cart' ? cart : favorites;
    const allSelected = items.length > 0 && items.every(item => selectedItems[item._id]);
    
    if (allSelected) {
      setSelectedItems({});
    } else {
      const newSelected = {};
      items.forEach(item => { newSelected[item._id] = true; });
      setSelectedItems(newSelected);
    }
  };

  // সিলেক্টেড আইটেমের দাম
  const getSelectedTotal = () => {
    const items = activeTab === 'cart' ? cart : favorites;
    return items.reduce((total, item) => {
      if (selectedItems[item._id]) {
        const price = item.offerPrice || item.price;
        const quantity = activeTab === 'cart' ? (item.quantity || 1) : 1;
        return total + (price * quantity);
      }
      return total;
    }, 0);
  };

  // আইটেম রিমুভ
  const removeItem = (itemId) => {
    if (activeTab === 'favorites') {
      const newFavorites = favorites.filter(item => item._id !== itemId);
      setFavorites(newFavorites);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
    } else if (activeTab === 'cart') {
      const newCart = cart.filter(item => item._id !== itemId);
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
    // সিলেক্টেড থেকে রিমুভ
    const newSelected = { ...selectedItems };
    delete newSelected[itemId];
    setSelectedItems(newSelected);
  };

  // সিঙ্গেল আইটেম বাই
  const handleSingleBuy = (item) => {
    setSingleItem(item);
    setShowSingleBuyPopup(true);
  };

  // বাল্ক রিমুভ
  const removeSelected = () => {
    const selectedIds = Object.keys(selectedItems).filter(id => selectedItems[id]);
    
    if (activeTab === 'favorites') {
      const newFavorites = favorites.filter(item => !selectedIds.includes(item._id));
      setFavorites(newFavorites);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
    } else if (activeTab === 'cart') {
      const newCart = cart.filter(item => !selectedIds.includes(item._id));
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
    setSelectedItems({});
  };

  // চেকআউট চেক
  const handleBuySelected = () => {
    const selectedItemsList = activeTab === 'cart' 
      ? cart.filter(item => selectedItems[item._id])
      : favorites.filter(item => selectedItems[item._id]);
    
    if (selectedItemsList.length === 0) {
      alert('Please select items to buy');
      return;
    }
    
    setShowCheckout(true);
  };

  // সব আইটেম বাই
  const handleBuyAll = () => {
    const items = activeTab === 'cart' ? cart : favorites;
    if (items.length === 0) return;
    
    const newSelected = {};
    items.forEach(item => { newSelected[item._id] = true; });
    setSelectedItems(newSelected);
    setShowCheckout(true);
  };

  const handleShippingSubmit = (e, isSingle = false, singleItemData = null) => {
    e.preventDefault();
    
    const itemsToBuy = isSingle && singleItemData 
      ? [singleItemData]
      : (activeTab === 'cart' ? cart.filter(item => selectedItems[item._id]) : favorites.filter(item => selectedItems[item._id]));
    
    const totalAmount = isSingle && singleItemData
      ? (singleItemData.offerPrice || singleItemData.price)
      : getSelectedTotal();
    
    const orderData = {
      orderId: `ORD_${Date.now()}`,
      items: itemsToBuy,
      totalAmount: totalAmount,
      deliveryCharge: 110,
      advancePayment: shippingInfo.paymentMethod === 'bkash' ? 110 : 0,
      codAmount: totalAmount + 110 - (shippingInfo.paymentMethod === 'bkash' ? 110 : 0),
      shippingInfo,
      customerName: session?.user?.name,
      customerEmail: session?.user?.email,
      createdAt: new Date(),
      status: 'pending'
    };
    
    // অর্ডার সেভ
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    localStorage.setItem('orders', JSON.stringify([orderData, ...existingOrders]));
    
    // কেনা আইটেম রিমুভ
    if (!isSingle) {
      if (activeTab === 'cart') {
        const newCart = cart.filter(item => !selectedItems[item._id]);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
      } else if (activeTab === 'favorites') {
        const newFavorites = favorites.filter(item => !selectedItems[item._id]);
        setFavorites(newFavorites);
        localStorage.setItem('favorites', JSON.stringify(newFavorites));
      }
      setSelectedItems({});
    } else if (singleItemData) {
      if (activeTab === 'cart') {
        const newCart = cart.filter(item => item._id !== singleItemData._id);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
      } else if (activeTab === 'favorites') {
        const newFavorites = favorites.filter(item => item._id !== singleItemData._id);
        setFavorites(newFavorites);
        localStorage.setItem('favorites', JSON.stringify(newFavorites));
      }
    }
    
    setShowCheckout(false);
    setShowSingleBuyPopup(false);
    setSingleItem(null);
    alert('Order placed successfully!');
    router.push('/profile?tab=orders');
  };

  const items = activeTab === 'cart' ? cart : activeTab === 'orders' ? orders : activeTab === 'favorites' ? favorites : [];

  return (
    <div className="min-h-screen bg-[#fafaf8] py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Personal Info Card - শুধু নাম ও ইমেইল */}
        <div className="bg-white border border-gray-100 p-6 mb-8">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-light tracking-wide mb-4">Personal Information</h2>
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="text-gray-400 w-20 inline-block">Name:</span> 
                  <span className="text-black ml-2">{session?.user?.name || 'Not set'}</span>
                </p>
                <p className="text-sm">
                  <span className="text-gray-400 w-20 inline-block">Email:</span> 
                  <span className="text-black ml-2">{session?.user?.email || 'Not set'}</span>
                </p>
              </div>
            </div>
            <button 
              onClick={() => signOut({ callbackUrl: '/login' })} 
              className="border border-gray-200 px-6 py-2 text-xs tracking-wider hover:border-black hover:bg-black hover:text-white transition-all duration-200"
            >
              LOGOUT
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 mb-8 border-b border-gray-100">
          <Link
            href="/profile?tab=favorites"
            className={`px-6 py-3 text-xs tracking-wider uppercase transition-all duration-200 ${
              activeTab === 'favorites'
                ? 'text-black border-b-2 border-black'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Favorites ({favorites.length})
          </Link>
          <Link
            href="/profile?tab=cart"
            className={`px-6 py-3 text-xs tracking-wider uppercase transition-all duration-200 ${
              activeTab === 'cart'
                ? 'text-black border-b-2 border-black'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Cart ({cart.length})
          </Link>
          <Link
            href="/profile?tab=orders"
            className={`px-6 py-3 text-xs tracking-wider uppercase transition-all duration-200 ${
              activeTab === 'orders'
                ? 'text-black border-b-2 border-black'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Orders ({orders.length})
          </Link>
        </div>

        {/* Favorites & Cart Tab Content */}
        {(activeTab === 'favorites' || activeTab === 'cart') && items.length > 0 && (
          <>
            {/* Bulk Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={items.length > 0 && items.every(item => selectedItems[item._id])}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 accent-black"
                />
                <span className="text-xs text-gray-500 tracking-wide">SELECT ALL</span>
              </label>
              
              <div className="flex gap-3">
                {Object.keys(selectedItems).some(id => selectedItems[id]) && (
                  <>
                    <button
                      onClick={removeSelected}
                      className="text-xs text-gray-400 hover:text-red-500 transition-colors tracking-wide"
                    >
                      REMOVE SELECTED
                    </button>
                    <button
                      onClick={handleBuySelected}
                      className="bg-black text-white px-6 py-2 text-xs tracking-wider hover:bg-gray-800 transition-colors"
                    >
                      BUY SELECTED (৳{getSelectedTotal()})
                    </button>
                  </>
                )}
                <button
                  onClick={handleBuyAll}
                  className="border border-gray-200 px-6 py-2 text-xs tracking-wider hover:border-black transition-colors"
                >
                  BUY ALL
                </button>
              </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {items.map((item) => (
                <div key={item._id} className="group relative">
                  <div className="relative">
                    <Image
                      src={item.images?.[0]?.url || '/placeholder.png'}
                      alt={item.name}
                      width={500}
                      height={500}
                      className="w-full aspect-[3/4] object-cover bg-gray-100"
                    />
                    
                    {/* Checkbox */}
                    <label className="absolute top-3 left-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!selectedItems[item._id]}
                        onChange={() => toggleSelect(item._id)}
                        className="w-4 h-4 accent-black"
                      />
                    </label>
                    
                    {/* Buy Now Button */}
                    <button
                      onClick={() => handleSingleBuy(item)}
                      className="absolute bottom-3 left-3 right-3 bg-black text-white py-2 text-[10px] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      BUY NOW
                    </button>
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item._id)}
                      className="absolute top-3 right-3 w-7 h-7 bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="mt-3 space-y-1">
                    <h3 className="text-sm font-light text-black line-clamp-1">{item.name}</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">{item.teamName}</p>
                    <p className="text-sm font-medium text-black">৳{item.offerPrice || item.price}</p>
                    {activeTab === 'cart' && item.quantity > 1 && (
                      <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Empty State for Favorites/Cart */}
        {(activeTab === 'favorites' || activeTab === 'cart') && items.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🛍️</div>
            <h3 className="text-lg font-light tracking-wide mb-2">
              No {activeTab === 'favorites' ? 'favorites' : 'items in cart'}
            </h3>
            <Link href="/products" className="text-black text-sm border-b border-black pb-0.5">
              BROWSE PRODUCTS
            </Link>
          </div>
        )}

        {/* Orders Tab Content */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">📦</div>
                <h3 className="text-lg font-light tracking-wide mb-2">No orders yet</h3>
                <Link href="/products" className="text-black text-sm border-b border-black pb-0.5">
                  START SHOPPING
                </Link>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.orderId} className="bg-white border border-gray-100 p-5">
                  <div className="flex flex-wrap justify-between items-start gap-3 mb-4 pb-3 border-b border-gray-100">
                    <div>
                      <p className="text-[10px] text-gray-400 tracking-wide">ORDER ID</p>
                      <p className="text-xs font-mono">{order.orderId}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 tracking-wide">DATE</p>
                      <p className="text-xs">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 tracking-wide">TOTAL</p>
                      <p className="text-xs font-medium">৳{order.codAmount}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 tracking-wide">STATUS</p>
                      <p className="text-xs text-green-600 capitalize">{order.status}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 overflow-x-auto">
                    {order.items.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="w-16 flex-shrink-0">
                        <Image
                          src={item.images?.[0]?.url || '/placeholder.png'}
                          alt={item.name}
                          width={60}
                          height={60}
                          className="w-full aspect-square object-cover bg-gray-100"
                        />
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="w-16 flex-shrink-0 bg-gray-100 flex items-center justify-center text-xs">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Bulk Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
              <h2 className="text-xl font-light tracking-wide">Shipping Details</h2>
              <button onClick={() => setShowCheckout(false)} className="text-2xl text-gray-400 hover:text-black">×</button>
            </div>
            <ShippingForm 
              shippingInfo={shippingInfo} 
              setShippingInfo={setShippingInfo} 
              districts={districts} 
              onSubmit={(e) => handleShippingSubmit(e, false)} 
              totalAmount={getSelectedTotal()}
              session={session}
            />
          </div>
        </div>
      )}

      {/* Single Item Buy Popup */}
      {showSingleBuyPopup && singleItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
              <h2 className="text-xl font-light tracking-wide">Buy Now</h2>
              <button onClick={() => { setShowSingleBuyPopup(false); setSingleItem(null); }} className="text-2xl text-gray-400 hover:text-black">×</button>
            </div>
            <div className="p-6">
              {/* Product Preview */}
              <div className="flex gap-4 mb-6 pb-4 border-b border-gray-100">
                <Image
                  src={singleItem.images?.[0]?.url || '/placeholder.png'}
                  alt={singleItem.name}
                  width={80}
                  height={80}
                  className="w-20 h-20 object-cover bg-gray-100"
                />
                <div>
                  <h3 className="font-medium">{singleItem.name}</h3>
                  <p className="text-sm text-gray-500">{singleItem.teamName}</p>
                  <p className="text-lg font-medium mt-1">৳{singleItem.offerPrice || singleItem.price}</p>
                </div>
              </div>
              <ShippingForm 
                shippingInfo={shippingInfo} 
                setShippingInfo={setShippingInfo} 
                districts={districts} 
                onSubmit={(e) => handleShippingSubmit(e, true, singleItem)} 
                totalAmount={singleItem.offerPrice || singleItem.price}
                isSingle={true}
                session={session}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Shipping Form Component
function ShippingForm({ shippingInfo, setShippingInfo, districts, onSubmit, totalAmount, isSingle = false, session }) {
  
  // সেশন থেকে নাম অটো ফিল
  useEffect(() => {
    if (session?.user?.name && !shippingInfo.fullName) {
      setShippingInfo(prev => ({ ...prev, fullName: session.user.name }));
    }
  }, [session, setShippingInfo, shippingInfo.fullName]);
  
  return (
    <form onSubmit={onSubmit} className="p-6 space-y-5">
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">Full Name</label>
        <input 
          type="text" 
          required 
          value={shippingInfo.fullName} 
          onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors" 
          placeholder="Your full name" 
        />
      </div>
      
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">Mobile Number</label>
        <input 
          type="tel" 
          required 
          value={shippingInfo.phone} 
          onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors" 
          placeholder="01XXXXXXXXX" 
        />
      </div>
      
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">Mobile Number 2 (Optional)</label>
        <input 
          type="tel" 
          value={shippingInfo.phone2} 
          onChange={(e) => setShippingInfo({...shippingInfo, phone2: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors" 
          placeholder="01XXXXXXXXX" 
        />
      </div>
      
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">District</label>
        <select 
          required 
          value={shippingInfo.district} 
          onChange={(e) => setShippingInfo({...shippingInfo, district: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors bg-white"
        >
          <option value="">Select District</option>
          {districts.map(district => <option key={district} value={district}>{district}</option>)}
        </select>
      </div>
      
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">Thana/Upazila</label>
        <input 
          type="text" 
          required 
          value={shippingInfo.thana} 
          onChange={(e) => setShippingInfo({...shippingInfo, thana: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors" 
          placeholder="Your thana/upazila" 
        />
      </div>
      
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">Address (House no, Road, Area)</label>
        <textarea 
          required 
          rows="2" 
          value={shippingInfo.address} 
          onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors resize-none" 
          placeholder="Your full address" 
        />
      </div>
      
      <div>
        <label className="block text-[10px] tracking-wide text-gray-400 uppercase mb-1">Order Note (Optional)</label>
        <textarea 
          rows="2" 
          value={shippingInfo.note} 
          onChange={(e) => setShippingInfo({...shippingInfo, note: e.target.value})} 
          className="w-full border-b border-gray-200 px-0 py-2 outline-none focus:border-black transition-colors resize-none" 
          placeholder="Any special instruction..." 
        />
      </div>
      
      {/* Price Summary */}
      <div className="border-t border-gray-100 pt-5 mt-3 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="text-black">৳{totalAmount}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Delivery Charge</span>
          <span className="text-black">৳110</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Advance Payment (bKash)</span>
          <span className="text-black">৳{shippingInfo.paymentMethod === 'bkash' ? 110 : 0}</span>
        </div>
        <div className="flex justify-between text-lg font-medium pt-2 border-t border-gray-100">
          <span>Cash on Delivery</span>
          <span>৳{totalAmount + 110 - (shippingInfo.paymentMethod === 'bkash' ? 110 : 0)}</span>
        </div>
      </div>
      
      {/* Payment Method */}
      <div className="border-t border-gray-100 pt-5">
        <p className="text-[10px] tracking-wide text-gray-400 uppercase mb-3">Payment Method</p>
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              value="bkash" 
              checked={shippingInfo.paymentMethod === 'bkash'} 
              onChange={(e) => setShippingInfo({...shippingInfo, paymentMethod: e.target.value})} 
              className="accent-black" 
            />
            <span className="text-sm">bKash (Advance ৳110)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              value="cod" 
              checked={shippingInfo.paymentMethod === 'cod'} 
              onChange={(e) => setShippingInfo({...shippingInfo, paymentMethod: e.target.value})} 
              className="accent-black" 
            />
            <span className="text-sm">Cash on Delivery</span>
          </label>
        </div>
      </div>
      
      <button 
        type="submit" 
        className="w-full bg-black text-white py-3 text-sm tracking-wider hover:bg-gray-800 transition-colors mt-4"
      >
        PLACE ORDER
      </button>
    </form>
  );
}