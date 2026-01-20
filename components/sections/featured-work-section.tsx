"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

// Hero Carousel Data
const heroSlides = [
  {
    id: 1,
    category: "Production & Promotion",
    title: "INFRAME",
    description: "Founded by Seife Molla and Elyase Takele.",
    image: "/2026-01-14_16-01.png",
    buttonText: "Read Story",
  },
  {
    id: 2,
    category: "Expertise",
    title: "VISUAL MASTERY",
    description: "TV, editing, and motion graphics excellence.",
    image: "/2026-01-14_16-53.png",
    buttonText: "See Work",
  },
  {
    id: 3,
    category: "Advertising",
    title: "BRAND STORIES",
    description: "Shaping clear visuals that connect with people.",
    image: "/2026-01-14_16-56.png",
    buttonText: "View Projects",
  },
  {
    id: 4,
    category: "Philosophy",
    title: "REAL RESULTS",
    description: "Turning ideas into polished, practical results.",
    image: "/2026-01-14_16-58.png",
    buttonText: "Our Approach",
  },
];

// Service Cards Data
const serviceCards = [
  {
    id: 1,
    logo: "Inframe",
    title: "Commercials",
    label: "TV & Digital",
    action: "View Work",
    image: "/2026-01-15_12-00.png",
    color: "from-blue-400/20 to-blue-600/20",
  },
  {
    id: 2,
    logo: "Inframe",
    title: "Documentaries",
    label: "Storytelling",
    action: "Watch Now",
    image: "/2026-01-15_12-01.png",
    color: "from-pink-400/20 to-rose-600/20",
  },
  {
    id: 3,
    logo: "Inframe",
    title: "Event Coverage",
    subtitle: "& Branding",
    label: "Live",
    action: "See Events",
    image: "/2026-01-15_09-43.png",
    color: "from-red-400/20 to-red-600/20",
  },
];

export function FeaturedWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-slide logic
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 6000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, activeIndex]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    // Optional: Pause on manual interaction
    setIsPlaying(false);
  };

  // Helper to get slide classes based on position relative to active activeIndex
  const getSlideClasses = (index: number) => {
    const total = heroSlides.length;
    // Calculate distance with wrap-around logic
    let dist = (index - activeIndex + total) % total;
    if (dist > total / 2) dist -= total;

    // Base transform/opacity styles
    let transformStyles = "";
    
    if (dist === 0) {
      // Active (Center)
      transformStyles = "z-20 scale-100 translate-x-0 opacity-100";
    } else if (dist === -1 || (activeIndex === 0 && index === total - 1)) {
      // Previous (Left)
      transformStyles = "z-10 scale-100 -translate-x-[102%] opacity-100";
    } else if (dist === 1 || (activeIndex === total - 1 && index === 0)) {
      // Next (Right)
      transformStyles = "z-10 scale-100 translate-x-[102%] opacity-100";
    } else {
      // Others (Hidden/Far)
      transformStyles = "z-0 scale-95 opacity-0 pointer-events-none"; 
    }

    return transformStyles;
  };

  return (
    <section className="bg-black w-full overflow-hidden pt-8 pb-12 font-sans">
      <div className="relative w-full max-w-[1920px] mx-auto">
        
        {/* --- HERO ITEMS (Carousel) --- */}
        {/* 
            Container handles the positioning. 
            We use a fixed height container. 
            Items are absolutely positioned.
        */}
        <div className="relative h-[400px] sm:h-[500px] lg:h-[650px] w-full flex justify-center items-center mb-6">
          <div className="relative w-[92%] sm:w-[85%] md:w-[80%] lg:w-[68%] h-full perspective-[1000px]">
            {heroSlides.map((slide, index) => {
              const styles = getSlideClasses(index);
              const isActive = index === activeIndex;

              return (
                <div
                  key={slide.id}
                  className={cn(
                    "absolute top-0 left-0 w-full h-full overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform shadow-2xl",
                    styles
                  )}
                  onClick={() => !isActive && goToSlide(index)}
                >
                  {/* Image */}
                  <div className="relative w-full h-full">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      priority={isActive}
                      className="object-cover"
                    />
                    {/* Dark gradient at bottom only */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>

                  {/* Content (Title + Button) */}
                  <div className={cn(
                    "absolute bottom-0 left-0 w-full p-6 md:p-10 lg:p-14 flex flex-col items-start justify-end h-full transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-0"
                  )}>
                    {/* Large Title (Mimicking the Logo) */}
                    <div className="mb-auto mt-auto self-center lg:self-center">
                       {/* This could be an image logo in a real app */}
                       <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white text-center drop-shadow-2xl uppercase italic tracking-tighter">
                         {slide.title}
                       </h2>
                    </div>

                    {/* Bottom Row: Button + Description */}
                    <div className="w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-4 mt-8">
                       <div className="flex items-center gap-4">
                         <button className="bg-white text-black px-6 md:px-8 py-3 rounded-full font-bold text-sm md:text-base hover:bg-gray-200 transition-colors">
                           {slide.buttonText}
                         </button>
                         <div className="flex items-center gap-2 text-white font-medium text-sm md:text-base drop-shadow-md">
                           <span className="font-bold">{slide.category}</span>
                           <span>•</span>
                           <span className="opacity-90">{slide.description}</span>
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- PROMO GRID (Service Cards) --- */}
        {/* These sit below the main carousel. 
            On Apple site, this is often a separate slider, but we'll implement as a grid row for now 
            to match the static screenshot structure. 
        */}
        <div className="flex justify-center w-full px-4 mb-10 overflow-x-auto no-scrollbar">
           <div className="flex gap-4 md:gap-6 min-w-max md:min-w-0">
              {serviceCards.map((card) => (
                <div 
                  key={card.id}
                  className="relative group w-[280px] sm:w-[360px] md:w-[420px] aspect-[16/9] bg-[#1c1c1e] overflow-hidden cursor-pointer hover:scale-[1.01] transition-transform duration-300"
                >
                  {/* Background Image */}
                  <Image 
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  {/* Subtle Color Overlay */}
                  <div className={cn("absolute inset-0 bg-gradient-to-br mix-blend-overlay opacity-30", card.color)} />
                  {/* Dark Gradient for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Top Logo */}
                  <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-1">
                    <span className="text-white font-semibold text-sm md:text-base drop-shadow-md">
                      {card.logo}
                    </span>
                  </div>

                  {/* Content (Bottom) */}
                  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 right-4 md:right-6">
                    <div className="flex justify-between items-end">
                      <div className="max-w-[60%]">
                        <p className="text-white/80 text-xs md:text-sm font-medium mb-1">{card.title}</p>
                        {card.subtitle && (
                           <p className="text-white/60 text-xs md:text-sm">{card.subtitle}</p>
                        )}
                        <p className="text-white text-base md:text-xl font-bold leading-tight mt-1">
                          {card.label === "Music" ? "Radio" : card.title}
                        </p>
                      </div>

                      {/* Pill Button (Bottom Right) */}
                      <button className="bg-white text-black px-4 md:px-6 py-2 rounded-full font-bold text-xs md:text-sm hover:bg-gray-200 transition-colors whitespace-nowrap">
                        {card.action}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* --- CONTROLS / PAGINATION --- */}
        <div className="w-full flex items-center justify-center gap-6 pb-6">
          {/* Dots */}
          <div className="flex items-center gap-3">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  idx === activeIndex 
                    ? "bg-white/90 scale-125" 
                    : "bg-white/30 hover:bg-white/50"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Play/Pause Toggle */}
          <button 
             onClick={() => setIsPlaying(!isPlaying)}
             className="w-4 h-4 text-white/50 hover:text-white transition-colors"
             aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          >
             {isPlaying ? <Pause size={12} fill="currentColor"/> : <Play size={12} fill="currentColor"/>}
          </button>
        </div>

      </div>
    </section>
  );
}
