"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, Grid, Camera, Megaphone, Disc, Cloud, ChevronRight } from "lucide-react";

export function PromoGridSection() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Block 1: Bundle Package */}
        <div className="bg-white/50 rounded-3xl p-8 md:p-16 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-32">
          {/* Icons Grid */}
          <div className="grid grid-cols-3 gap-6">
            <div className="w-16 h-16 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
              <Play className="w-8 h-8 text-white fill-current" />
            </div>
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
              <Grid className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
              <Camera className="w-8 h-8 text-white" />
            </div>
            {/* Row 2 */}
            <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
              <Megaphone className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-lime-500 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
              <Disc className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-cyan-400 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
              <Cloud className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left max-w-md">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 block">
              Complete Package
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-8 leading-tight">
              Bundle production with post and promotion. And save more.
            </h2>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Get a quote
              </button>
              <Link href="#" className="flex items-center text-blue-600 font-medium hover:underline">
                Learn more <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Block 2: Artists & Musicians */}
        <div className="bg-white/50 rounded-3xl p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-16 overflow-hidden">
          <div className="text-center lg:text-left max-w-lg lg:pl-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-8 leading-tight">
              For artists and musicians, album art and music videos start at special rates.
            </h2>
            <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
              Work with us
            </button>
          </div>
          
          {/* Images */}
          <div className="flex gap-6 lg:mr-12 relative">
            <div className="relative w-40 h-72 md:w-56 md:h-96 rounded-2xl overflow-hidden shadow-2xl transform translate-y-4">
              <Image 
                src="/2026-01-14_16-53.png" 
                alt="Artist work 1" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative w-40 h-72 md:w-56 md:h-96 rounded-2xl overflow-hidden shadow-2xl transform -translate-y-4">
              <Image 
                src="/2026-01-14_16-56.png" 
                alt="Artist work 2" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Block 3: Two Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Cinema Grade */}
          <div className="bg-white/50 rounded-3xl p-12 text-center flex flex-col items-center">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Cinema Grade
            </span>
            <h3 className="text-3xl font-bold text-black mb-8 max-w-xs mx-auto">
              Professional quality. Cinematic in every frame.
            </h3>
            <div className="flex items-center gap-6 mb-12">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium text-sm hover:bg-blue-700 transition-colors">
                Start
              </button>
              <Link href="#" className="flex items-center text-blue-600 text-sm font-medium hover:underline">
                Learn more <ChevronRight className="w-3 h-3 ml-1" />
              </Link>
            </div>
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl max-w-sm">
               <Image 
                src="/2026-01-15_12-00.png" 
                alt="Cinema grade example" 
                fill 
                className="object-cover"
              />
              <div className="absolute top-4 right-4 text-white/50 font-mono text-xl">06</div>
            </div>
          </div>

          {/* Card 2: Multi-Platform */}
          <div className="bg-white/50 rounded-3xl p-12 text-center flex flex-col items-center">
             <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Multi-Platform
            </span>
            <h3 className="text-3xl font-bold text-black mb-8 max-w-xs mx-auto">
              Deliver your content to any screen.
            </h3>
             <div className="mb-12 h-10 flex items-center"> {/* Height matcher for alignment */}
               <Link href="#" className="flex items-center text-blue-600 text-sm font-medium hover:underline">
                Learn more <ChevronRight className="w-3 h-3 ml-1" />
              </Link>
            </div>
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl max-w-sm">
               <Image 
                src="/2026-01-15_12-01.png" 
                alt="Multi-platform example" 
                fill 
                className="object-cover"
              />
              {/* Optional overlay text from screenshot if needed, but clean is fine */}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
