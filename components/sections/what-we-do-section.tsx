import Link from "next/link";
import { Tv, Radio, Megaphone, ChevronRight } from "lucide-react";

export function WhatWeDoSection() {
  return (
    <section id="what-we-do" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Main Header */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6 tracking-tight">
            Everything you need
            <br />
            under one roof.
          </h2>
          <p className="text-gray-500 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            From concept to final delivery, our services cover every aspect of creative production. Work with us.
          </p>
        </div>

        {/* Services Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto mb-24">
          {/* TV Commercials */}
          <div className="flex flex-col items-center group">
            <div className="mb-6 p-4 rounded-3xl transition-transform duration-300 group-hover:scale-110">
              <Tv strokeWidth={1.5} className="w-20 h-20 text-black" />
            </div>
            <h3 className="text-lg font-medium text-black/80">TV Commercials</h3>
          </div>

          {/* Radio */}
          <div className="flex flex-col items-center group">
            <div className="mb-6 p-4 rounded-3xl transition-transform duration-300 group-hover:scale-110">
              <Radio strokeWidth={1.5} className="w-20 h-20 text-black" />
            </div>
            <h3 className="text-lg font-medium text-black/80">Radio</h3>
          </div>

          {/* Digital Campaign */}
          <div className="flex flex-col items-center group">
            <div className="mb-6 p-4 rounded-3xl transition-transform duration-300 group-hover:scale-110">
              <Megaphone strokeWidth={1.5} className="w-20 h-20 text-black" />
            </div>
            <h3 className="text-lg font-medium text-black/80">Digital Campaign</h3>
          </div>
        </div>

        {/* Platforms Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-black mb-4">
            See our work on your favorite
            <br className="hidden sm:block" />
            platforms and channels.
          </h3>
          
          <Link 
            href="#our-work" 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-lg mb-16 hover:underline"
          >
            View our Portfolio
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>

          {/* Platform Logos */}
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-8 md:gap-12 max-w-6xl mx-auto opacity-90">
            
            {/* YouTube */}
            <div className="flex items-center gap-3 group cursor-default">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-black fill-current group-hover:text-red-600 transition-colors">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span className="text-2xl font-bold text-black tracking-tighter group-hover:text-black transition-colors" style={{ fontFamily: 'sans-serif' }}>YouTube</span>
            </div>

            {/* TikTok */}
            <div className="flex items-center gap-1 group cursor-default">
              <span className="text-3xl font-black text-black tracking-[0.2em] group-hover:text-black transition-colors">TIKTOK</span>
            </div>

            {/* Instagram */}
            <div className="flex items-center gap-3 group cursor-default">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10 text-black group-hover:text-pink-600 transition-colors">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span className="text-3xl font-medium text-black group-hover:text-black transition-colors">Instagram</span>
            </div>

            {/* Facebook */}
            <div className="flex items-center gap-3 group cursor-default">
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-black fill-current group-hover:text-blue-600 transition-colors">
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.66-2.797 3.54v.433h3.614l-.463 3.667h-3.151v7.98h-4.997z" />
              </svg>
              <span className="text-3xl font-bold text-black group-hover:text-black transition-colors">facebook</span>
            </div>

            {/* Behance - No longer forced new line */}
            <div className="flex items-center group cursor-default">
               <span className="text-3xl font-bold text-black tracking-wide group-hover:text-blue-500 transition-colors">Behance</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
