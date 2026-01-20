"use client";

import Image from "next/image";

export function ClientsSection() {
  // Using placeholder logos - in production these would be actual client logos
  const clients = [
    { name: "Client 1", logo: "/2026-01-15_12-05.png" },
    { name: "Client 2", logo: "/2026-01-15_12-06.png" },
    { name: "Client 3", logo: "/2026-01-15_12-18.png" },
    { name: "Client 4", logo: "/2026-01-15_12-52.png" },
    { name: "Client 5", logo: "/2026-01-15_15-23.png" },
    { name: "Client 6", logo: "/2026-01-14_16-53.png" },
  ];

  return (
    <section className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
            Trusted by leading brands
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've had the privilege of working with amazing clients across various industries.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center group"
            >
              <div className="relative w-full aspect-square max-w-[150px] grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                  sizes="150px"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-gray-200">
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">
              500+
            </div>
            <div className="text-gray-600 font-medium">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">
              200+
            </div>
            <div className="text-gray-600 font-medium">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">
              50+
            </div>
            <div className="text-gray-600 font-medium">Team Members</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">
              10+
            </div>
            <div className="text-gray-600 font-medium">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
