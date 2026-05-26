// 'use client';

// import Link from 'next/link';
// import Image from 'next/image';
// import { usePathname } from 'next/navigation';
// import { useSession, signOut } from 'next-auth/react';
// import { useState } from 'react';
// import MobileMenu from './MobileMenu';

// // Import your logo
// import logo from '../../public/assets/logo.jpg';

// export default function Navbar() {
//   const { data: session } = useSession();
//   const pathname = usePathname();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   // Helper to check if link is active
//   const isActive = (path) => pathname === path;

//   const navLinks = [
//     { name: 'Jersey', href: '/products' },
//     { name: 'About Us', href: '/about' },
//     { name: 'Contact', href: '/contact' },
//   ];

//   return (
//     <>
//       <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center h-20">
            
//             {/* Logo - Using Next Image */}
//             <Link href="/" className="flex items-center">
//               <Image 
//                 src={logo} 
//                 alt="Jersey Brother BD" 
//                 width={150} 
//                 height={50} 
//                 className="h-12 w-auto object-contain rounded-full"
//                 priority
//               />
//             </Link>
            
//             {/* Desktop Navigation - Bright Underline for Active Tab */}
//             <div className="hidden md:flex items-center space-x-1 h-full">
//               {navLinks.map((link) => (
//                 <Link 
//                   key={link.href} 
//                   href={link.href} 
//                   className={`relative px-4 h-20 flex items-center text-sm font-semibold transition-all duration-200 ${
//                     isActive(link.href) 
//                       ? 'text-blue-600 border-b-4 border-blue-600' 
//                       : 'text-gray-600 hover:text-blue-600 border-b-4 border-transparent'
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//             </div>
            
//             {/* Desktop Icons & Auth */}
//             <div className="hidden md:flex items-center space-x-5">
//               <div className="flex items-center space-x-3">
//                 <Link 
//                   href="/profile?tab=favorites" 
//                   className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${isActive('/profile?tab=favorites') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
//                 >
//                   <span className="text-xl">❤️</span>
//                 </Link>
//                 <Link 
//                   href="/profile?tab=cart" 
//                   className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${isActive('/profile?tab=cart') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
//                 >
//                   <span className="text-xl">🛒</span>
//                 </Link>
//               </div>

//               {/* Vertical Divider */}
//               <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

//               {session ? (
//                 <div className="relative group py-2">
//                   <button className="flex items-center space-x-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                     <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
//                       {session.user.name?.charAt(0).toUpperCase()}
//                     </div>
//                     {/* <span className="hidden lg:block">{session.user.name?.split(' ')[0]}</span> */}
//                   </button>
                  
//                   {/* Dropdown Menu */}
//                   <div className="absolute right-0 top-full w-52 bg-white border border-gray-100 shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right group-hover:translate-y-1">
//                     <div className="px-4 py-2 border-b border-gray-50 mb-1">
//                        <p className="text-xs text-gray-400 uppercase tracking-wider">Account</p>
//                     </div>
//                     <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
//                       My Profile
//                     </Link>
//                     {session.user.role === 'admin' && (
//                       <Link href="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
//                         Admin Dashboard
//                       </Link>
//                     )}
//                     <hr className="my-1 border-gray-100" />
//                     <button 
//                       onClick={() => signOut()} 
//                       className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium"
//                     >
//                       Logout
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <Link 
//                   href="/login" 
//                   className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 shadow-sm transition-all active:scale-95"
//                 >
//                   Login
//                 </Link>
//               )}
//             </div>
            
//             {/* Mobile Menu Button */}
//             <button 
//               className="md:hidden p-2 rounded-lg bg-gray-50 text-gray-700 hover:text-blue-600"
//               onClick={() => setIsMobileMenuOpen(true)}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </nav>
      
//       <MobileMenu 
//         isOpen={isMobileMenuOpen} 
//         onClose={() => setIsMobileMenuOpen(false)} 
//         session={session}
//         signOut={signOut}
//       />
//     </>
//   );
// }




'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useState, useEffect } from 'react';
import MobileMenu from './MobileMenu';

// Import your logo
import logo from '../../public/assets/logo.jpg';

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // স্ক্রল ইফেক্ট
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to check if link is active
  const isActive = (path) => {
    if (path === '/products' && pathname === '/products') return true;
    if (path === '/about' && pathname === '/about') return true;
    if (path === '/contact' && pathname === '/contact') return true;
    return false;
  };

  const navLinks = [
    { name: 'Jersey', href: '/products' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm' 
          : 'bg-white border-b border-gray-100'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-14 md:h-16">
            
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <Image 
                src={logo} 
                alt="Jersey Brother BD" 
                width={120} 
                height={40} 
                className="h-8 md:h-9 w-auto object-contain transition-all duration-300 group-hover:opacity-80"
                priority
              />
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-0 h-full">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className={`relative px-3 py-1 text-sm font-medium transition-all duration-200 ${
                    isActive(link.href) 
                      ? 'text-gray-900' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                  {/* প্রিমিয়াম আন্ডারলাইন */}
                  <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gray-900 transition-all duration-200 ${
                    isActive(link.href) ? 'w-4' : 'w-0 group-hover:w-4'
                  }`}></span>
                </Link>
              ))}
            </div>
            
            {/* Desktop Icons & Auth */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Action Icons */}
              <div className="flex items-center space-x-0">
                <Link 
                  href="/profile?tab=favorites" 
                  className={`relative p-2 rounded-full transition-all duration-200 ${
                    pathname === '/profile' && pathname?.includes('favorites')
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </Link>
                
                <Link 
                  href="/profile?tab=cart" 
                  className={`relative p-2 rounded-full transition-all duration-200 ${
                    pathname === '/profile' && pathname?.includes('cart')
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </Link>
              </div>

              {/* Divider */}
              <div className="h-5 w-px bg-gray-200"></div>

              {session ? (
                <div className="relative group">
                  <button className="flex items-center space-x-1.5 px-2 py-1 rounded-full hover:bg-gray-50 transition-all duration-200">
                    <div className="w-7 h-7 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-medium">
                      {session.user.name?.charAt(0).toUpperCase()}
                    </div>
                    <svg className="w-3 h-3 text-gray-400 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute right-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden">
                      <div className="px-3 py-2 border-b border-gray-50 bg-gray-50/30">
                        <p className="text-[10px] text-gray-400 font-medium">Signed in as</p>
                        <p className="text-xs font-medium text-gray-800 truncate">{session.user.email}</p>
                      </div>
                      <div className="py-1">
                        <Link 
                          href="/profile" 
                          className="flex items-center gap-2 px-3 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          My Profile
                        </Link>
                        {session.user.role === 'admin' && (
                          <Link 
                            href="/admin" 
                            className="flex items-center gap-2 px-3 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Admin
                          </Link>
                        )}
                        <hr className="my-1 border-gray-100" />
                        <button 
                          onClick={() => signOut()} 
                          className="flex items-center gap-2 w-full text-left px-3 py-2 text-xs text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link 
                  href="/login" 
                  className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 bg-gray-900 text-white hover:bg-gray-800 active:scale-95"
                >
                  Sign In
                </Link>
              )}
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden relative w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-all duration-200"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
      
      {/* স্পেসার */}
      <div className="h-14 md:h-16"></div>
      
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        session={session}
        signOut={signOut}
      />
    </>
  );
}