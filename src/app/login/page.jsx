// 'use client';
// import { useState } from 'react';
// import { signIn } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';

// export default function LoginPage() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const router = useRouter();
  
//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     const result = await signIn('credentials', {
//       email,
//       password,
//       redirect: false,
//     });
    
//     if (result.error) {
//       setError(result.error);
//     } else {
//       router.push('/');
//     }
//   };
  
//   const handleForgotPassword = async () => {
//     if (!email) {
//       setError('Please enter your email first');
//       return;
//     }
    
//     const res = await fetch('/api/forgot-password', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email })
//     });
    
//     const data = await res.json();
//     alert(data.message);
//     if (data.resetToken) {
//       alert(`Reset token (demo): ${data.resetToken}`);
//     }
//   };
  
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
//       <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
//         <div>
//           <h2 className="text-center text-3xl font-bold text-gray-900">
//             Login to Your Account
//           </h2>
//         </div>
        
//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           {error && (
//             <div className="text-red-500 text-sm text-center">{error}</div>
//           )}
          
//           <div className="space-y-4">
//             <div>
//               <label className="text-sm font-medium text-gray-700">Email</label>
//               <input
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>
            
//             <div>
//               <label className="text-sm font-medium text-gray-700">Password</label>
//               <input
//                 type="password"
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               />
//             </div>
//           </div>
          
//           <div className="flex items-center justify-between">
//             <button
//               type="button"
//               onClick={handleForgotPassword}
//               className="text-sm text-blue-600 hover:text-blue-500"
//             >
//               Forgot password?
//             </button>
//           </div>
          
//           <button
//             type="submit"
//             className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//           >
//             Sign In
//           </button>
//         </form>
        
//         <div className="mt-6">
//           <div className="relative">
//             <div className="absolute inset-0 flex items-center">
//               <div className="w-full border-t border-gray-300"></div>
//             </div>
//             <div className="relative flex justify-center text-sm">
//               <span className="px-2 bg-white text-gray-500">Or continue with</span>
//             </div>
//           </div>
          
//           <button
//             onClick={() => signIn('google', { callbackUrl: '/' })}
//             className="mt-4 w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
//           >
//             Sign in with Google
//           </button>
//         </div>
        
//         <p className="mt-4 text-center text-sm text-gray-600">
//           Don't have an account?{' '}
//           <Link href="/signup" className="text-blue-600 hover:text-blue-500">
//             Sign up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }





'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });
    
    if (result.error) {
      setError(result.error);
    } else {
      router.push('/');
    }
  };
  
  const handleForgotPassword = async () => {
    if (!email) {
      setError('Please enter your email first');
      return;
    }
    
    const res = await fetch('/api/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    
    const data = await res.json();
    alert(data.message);
    if (data.resetToken) {
      alert(`Reset token (demo): ${data.resetToken}`);
    }
  };
  
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images - Responsive */}
      <div className="absolute inset-0 z-0">
        {/* Mobile Background */}
        <div className="block md:hidden w-full h-full relative">
          <Image
            src="/assets/auth.jpg"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        {/* Desktop Background */}
        <div className="hidden md:block w-full h-full relative">
          <Image
            src="/assets/lauth.jpg"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        {/* Dark Overlay for better readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      {/* Glassmorphism Card */}
      <div className="relative z-10 max-w-md w-full mx-4">
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-8 md:p-10">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-light tracking-wide text-white mb-2">
              Welcome Back
            </h2>
            <p className="text-white/60 text-sm tracking-wide font-light">
              Sign in to your account
            </p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/30 text-red-200 text-sm text-center py-2 rounded-lg">
                {error}
              </div>
            )}
            
            <div className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-xs tracking-wide text-white/70 uppercase mb-2 font-light">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-white/50 focus:bg-white/15 transition-all duration-200"
                  placeholder="your@email.com"
                />
              </div>
              
              {/* Password Field with Show/Hide */}
              <div>
                <label className="block text-xs tracking-wide text-white/70 uppercase mb-2 font-light">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-white/50 focus:bg-white/15 transition-all duration-200 pr-12"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs text-white/60 hover:text-white/90 transition-colors font-light tracking-wide"
              >
                Forgot password?
              </button>
            </div>
            
            <button
              type="submit"
              className="w-full bg-white text-gray-900 py-3 rounded-lg text-sm font-medium tracking-wide hover:bg-white/90 transition-all duration-200 active:scale-98 shadow-lg"
            >
              SIGN IN
            </button>
          </form>
          
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-transparent text-white/50 tracking-wide">Or continue with</span>
              </div>
            </div>
            
            <button
              onClick={() => signIn('google', { callbackUrl: '/' })}
              className="mt-4 w-full flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg py-3 text-sm font-light text-white hover:bg-white/20 transition-all duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </button>
          </div>
          
          <p className="mt-6 text-center text-xs text-white/50 tracking-wide">
            Don't have an account?{' '}
            <Link href="/signup" className="text-white/80 hover:text-white transition-colors font-medium">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}