"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";

// Sample data for the featured carousel
const featuredProjects = [
  {
    id: 1,
    category: "Brand Film",
    title: "Transforming visions into visual stories.",
    image: "/2026-01-14_16-01.png", // Placeholder
    color: "bg-orange-500", // Fallback color if image fails or for tint
  },
  {
    id: 2,
    category: "Commercial",
    title: "Brewing excellence in every bottle.",
    image: "/2026-01-14_16-53.png",
    color: "bg-blue-600",
  },
  {
    id: 3,
    category: "Documentary",
    title: "Capturing the essence of nature.",
    image: "/2026-01-14_16-56.png",
    color: "bg-green-600",
  },
  {
    id: 4,
    category: "Event",
    title: "Moments that last a lifetime.",
    image: "/2026-01-14_16-58.png",
    color: "bg-purple-600",
  },
];

// Sample data for the grid below
const gridProjects = [
  { id: 1, image: "/2026-01-14_16-59.png" },
  { id: 2, image: "/2026-01-14_17-00.png" },
  { id: 3, image: "/2026-01-15_09-43.png" },
  { id: 4, image: "/2026-01-15_09-45.png" },
  { id: 5, image: "/2026-01-15_10-08.png" },
  { id: 6, image: "/2026-01-15_10-25.png" },
  { id: 7, image: "/2026-01-15_12-00.png" },
  { id: 8, image: "/2026-01-15_12-01.png" },
];

export function FeaturedWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  // Helper to get previous and next indices
  const getPrevIndex = (current: number) => 
    (current - 1 + featuredProjects.length) % featuredProjects.length;
  const getNextIndex = (current: number) => 
    (current + 1) % featuredProjects.length;

  return (
    <section className="bg-black py-20 overflow-hidden" id="our-work">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Carousel Section */}
        <div className="relative mb-8 h-[500px] flex items-center justify-center">
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 z-20 p-2 text-white/50 hover:text-white transition-colors"
          >
            <ChevronLeft size={48} />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-4 z-20 p-2 text-white/50 hover:text-white transition-colors"
          >
            <ChevronRight size={48} />
          </button>

          {/* Slides Container */}
          <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
             {featuredProjects.map((project, index) => {
               // Determine position
               let position = 'hidden';
               if (index === activeIndex) position = 'center';
               else if (index === getPrevIndex(activeIndex)) position = 'left';
               else if (index === getNextIndex(activeIndex)) position = 'right';

               return (
                 <div
                   key={project.id}
                   className={cn(
                     "absolute transition-all duration-500 ease-in-out rounded-[2rem] overflow-hidden shadow-2xl",
                     position === 'center' 
                       ? "w-full md:w-[80%] lg:w-[70%] h-full z-10 opacity-100 scale-100 translate-x-0" 
                       : "w-full md:w-[80%] lg:w-[70%] h-[85%] z-0 opacity-40 grayscale pointer-events-none",
                     position === 'left' && "-translate-x-[20%] md:-translate-x-[60%]",
                     position === 'right' && "translate-x-[20%] md:translate-x-[60%]",
                     position === 'hidden' && "opacity-0 scale-90"
                   )}
                 >
                   {/* Background Image */}
                   <div className="relative w-full h-full">
                     <Image
                       src={project.image}
                       alt={project.title}
                       fill
                       className="object-cover"
                     />
                     {/* Overlay for text readability */}
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                     
                     {/* Featured Tag */}
                     <div className="absolute top-8 left-8">
                       <span className="text-white text-sm font-medium tracking-wide">Featured Project</span>
                     </div>

                     {/* Content Bottom */}
                     <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                       <div>
                         <h3 className="text-white text-3xl font-bold mb-2">{project.category}</h3>
                         <p className="text-white/80 text-lg">{project.title}</p>
                       </div>
                       
                       <button className="bg-white text-black px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors">
                         View Project
                         <Play size={16} fill="currentColor" />
                       </button>
                     </div>
                   </div>
                 </div>
               );
             })}
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gridProjects.map((item) => (
            <div 
              key={item.id} 
              className="relative aspect-video rounded-xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={item.image}
                alt={`Project ${item.id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
