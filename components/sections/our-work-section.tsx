"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";

export function OurWorkSection() {
  const portfolioItems = [
    {
      id: 1,
      title: "Brand Campaign",
      category: "Commercial",
      image: "/2026-01-14_16-58.png",
      span: "col-span-2 row-span-2",
    },
    {
      id: 2,
      title: "Product Showcase",
      category: "Product",
      image: "/2026-01-14_16-59.png",
      span: "col-span-1",
    },
    {
      id: 3,
      title: "Event Coverage",
      category: "Event",
      image: "/2026-01-14_17-00.png",
      span: "col-span-1",
    },
    {
      id: 4,
      title: "Documentary",
      category: "Film",
      image: "/2026-01-15_12-00.png",
      span: "col-span-1",
    },
    {
      id: 5,
      title: "Music Video",
      category: "Music",
      image: "/2026-01-15_12-01.png",
      span: "col-span-1",
    },
    {
      id: 6,
      title: "Corporate",
      category: "Business",
      image: "/2026-01-15_12-02.png",
      span: "col-span-2",
    },
  ];

  return (
    <section id="our-work" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
            Our Work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl">
            Explore our portfolio of creative projects that showcase our expertise in visual storytelling and production.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 auto-rows-[300px]">
          {portfolioItems.map((item, index) => (
            <Card
              key={item.id}
              className={`relative overflow-hidden group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500 ${
                index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              } ${index === 5 ? "sm:col-span-2" : ""}`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-orange-500 text-sm font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="text-white text-2xl font-bold mt-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
