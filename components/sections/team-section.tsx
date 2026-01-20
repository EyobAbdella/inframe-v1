"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail } from "lucide-react";

export function TeamSection() {
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Creative Director",
      image: "/2026-01-14_16-58.png",
      bio: "Award-winning director with 15+ years in visual storytelling.",
      linkedin: "#",
      email: "alex@inframe.com",
    },
    {
      name: "Sarah Chen",
      role: "Lead Producer",
      image: "/2026-01-14_16-59.png",
      bio: "Experienced producer specializing in commercial content.",
      linkedin: "#",
      email: "sarah@inframe.com",
    },
    {
      name: "Marcus Williams",
      role: "Director of Photography",
      image: "/2026-01-14_17-00.png",
      bio: "Cinematographer with a keen eye for visual composition.",
      linkedin: "#",
      email: "marcus@inframe.com",
    },
    {
      name: "Emma Davis",
      role: "Head of Post-Production",
      image: "/2026-01-15_12-00.png",
      bio: "Expert editor and colorist delivering stunning final products.",
      linkedin: "#",
      email: "emma@inframe.com",
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate creatives dedicated to bringing your vision to life.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Image */}
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Social Links */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <a
                      href={member.linkedin}
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5 text-white" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5 text-white" />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-1">
                    {member.name}
                  </h3>
                  <p className="text-orange-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
