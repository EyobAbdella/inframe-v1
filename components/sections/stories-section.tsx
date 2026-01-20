"use client";

import Image from "next/image";
import Link from "next/link";

export function StoriesSection() {
  const services = [
    {
      id: 1,
      category: "Album Art",
      title: "Visual storytelling.",
      subtitle: "For every artist.",
      image: "/2026-01-15_09-43.png",
      link: "#",
    },
    {
      id: 2,
      category: "Creative Production",
      title: "Ideas brought to life.",
      subtitle: "Frame by frame.",
      image: "/2026-01-15_10-08.png",
      link: "#",
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-black text-sm lg:text-base font-medium mb-6 tracking-wide">
            Production & Promotion
          </p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black leading-tight mb-8">
            Stories that move.
            <br />
            Visuals that stay.
          </h2>
          <div className="max-w-3xl mx-auto space-y-2 text-black text-base lg:text-lg">
            <p>A full-service creative production and promotion studio</p>
            <p>Helping brands, artists, and organizations tell powerful visual stories</p>
            <p>From startups to enterprises, we scale with your vision</p>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.category}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div className="bg-gradient-to-b from-gray-900 to-black p-8">
                <p className="text-white/70 text-sm font-medium mb-3 tracking-wide">
                  {service.category}
                </p>
                <h3 className="text-white text-2xl lg:text-3xl font-bold mb-1">
                  {service.title}
                </h3>
                <p className="text-white text-2xl lg:text-3xl font-bold mb-6">
                  {service.subtitle}
                </p>
                <Link
                  href={service.link}
                  className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300 group/link"
                >
                  Learn more
                  <svg
                    className="ml-1 w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
