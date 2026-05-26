'use client';
import { useState, useEffect, useRef } from 'react';

export default function Story() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    fetchVideos();
  }, []);
  
  const fetchVideos = async () => {
    try {
      const res = await fetch('/api/stories');
      const data = await res.json();
      setVideos(data);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <div className="bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">Loading videos...</div>
        </div>
      </div>
    );
  }
  
  if (videos.length === 0) {
    return null;
  }
  
  return (
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 py-16 overflow-hidden">
      {/* 150px margin on both sides - responsive */}
      <div className="px-[15px] sm:px-[30px] md:px-[60px] lg:px-[100px] xl:px-[150px] mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-start text-black uppercase">
          Check Out Our Jersey Stories
        </h2>
      </div>
      
      <div 
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          className="flex gap-4 sm:gap-5 md:gap-6 animate-scroll"
          style={{
            animationPlayState: isHovered ? 'paused' : 'running',
            width: 'fit-content'
          }}
        >
          {/* Original videos */}
          {videos.map((video) => (
            <StoryCard key={video._id} video={video} />
          ))}
          {/* Duplicate for seamless loop */}
          {videos.map((video) => (
            <StoryCard key={`duplicate-${video._id}`} video={video} />
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scrollLeft 30s linear infinite;
        }
        
        @media (max-width: 640px) {
          .animate-scroll {
            animation-duration: 20s;
          }
        }
      `}</style>
    </div>
  );
}

// স্টোরি কার্ড কম্পোনেন্ট - 9:19 ratio, auto play
function StoryCard({ video }) {
  const videoRef = useRef(null);
  
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log('Auto-play prevented:', error);
      });
    }
  }, []);
  
  return (
    <div className="flex-none w-64 sm:w-72 md:w-80 bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 transform">
      {/* 9:19 Aspect Ratio Container */}
      <div className="relative" style={{ aspectRatio: '9/19' }}>
        <video 
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Gradient Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Title at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
          <h3 className="text-white font-bold text-sm sm:text-base md:text-lg line-clamp-2 drop-shadow-lg">
            {video.title}
          </h3>
        </div>
      </div>
    </div>
  );
}