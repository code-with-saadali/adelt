"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cases } from "./data";

const CasesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-16 px-5 md:pl-32 md:pr-14 bg-[#F5F4F0] container mx-auto">
      <h2 className="text-3xl md:text-4xl lg:text-5xl mb-8 md:mb-12 font-medium">
        Our Cases
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {cases.map((item, index) => (
          <Link
            href={`/cases/${item.slug}`}
            key={item.slug}
            className={`relative bg-white rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 ${
              hoveredIndex !== null && hoveredIndex !== index
                ? "opacity-50"
                : "opacity-100"
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Image */}
            <div className="relative w-full h-56 sm:h-64 md:h-80 overflow-hidden rounded-xl">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500 rounded-xl"
              />
            </div>

            {/* Mobile: always-visible title below image */}
            <div className="md:hidden p-4">
              <h3 className="text-base font-semibold">{item.title}</h3>
              {item.description && (
                <p className="text-gray-600 text-sm mt-1">{item.description}</p>
              )}
            </div>

            {/* Desktop: hover popup */}
            {hoveredIndex === index && (
              <div className="hidden md:block absolute top-full left-0 right-0 mt-2 bg-[#F5F4F0] rounded-lg shadow-xl p-4 z-20">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                {item.description && (
                  <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                )}
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CasesSection;