"use client";

import Image from "next/image";

const services = [
  {
    title: "Branding",
    price: "2500€+",
    img: "https://images.unsplash.com/photo-1636622433525-127afdf3662d?w=600&h=600&fit=crop",
    extra: null,
  },
  {
    title: "Website design\n& development",
    price: "6000€+",
    img: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&h=600&fit=crop",
    extra: null,
  },
  {
    title: "Marketing &\nperformance\nstrategies",
    price: "3000€",
    img: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=600&h=600&fit=crop",
    extra: null,
  },
  {
    title: "UX/UI",
    price: "35€/hour",
    img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=600&fit=crop",
    extra: "FIGMA PORTFOLIO",
  },
];

export default function PricingSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 px-5 md:pl-32 md:pr-14">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-black leading-tight tracking-tight mb-8 md:mb-12">
        And what about<br />prices?
      </h2>

      {/* Cards grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-4 md:mb-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="relative bg-[#f5f4f0] rounded-2xl overflow-hidden flex flex-col justify-between"
            style={{ minHeight: 320 }}
          >
            {/* Top: title + price */}
            <div className="p-4 md:p-6 pb-0 z-10 relative">
              <h3 className="text-base sm:text-xl md:text-2xl font-semibold text-black leading-snug whitespace-pre-line mb-1">
                {s.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base font-normal">{s.price}</p>
            </div>

            {/* Image */}
            <div className="relative flex-1 mt-3 md:mt-4">
              <Image
                src={s.img}
                alt={s.title}
                width={500}
                height={500}
                className="w-full h-full object-cover object-top"
                style={{ minHeight: 160 }}
              />
            </div>

            {/* Bottom buttons */}
            <div className="absolute bottom-3 md:bottom-6 left-3 md:left-6 right-3 md:right-6 space-y-2 md:space-y-3 z-10">
              {s.extra && (
                <button className="w-full px-3 md:px-4 py-2 md:py-2.5 rounded-full border border-black bg-white text-black text-[0.6rem] md:text-xs font-semibold tracking-widest uppercase hover:bg-black hover:text-white transition-colors duration-200">
                  {s.extra}
                </button>
              )}
              <button className="w-full px-4 md:px-6 cursor-pointer py-2 md:py-3 rounded-full bg-black text-white text-[0.6rem] md:text-xs font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors duration-200 whitespace-nowrap">
                BOOK A CALL
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="bg-[#f5f4f0] p-4 md:p-6 rounded-xl">
        <p className="text-lg sm:text-xl md:text-2xl font-semibold text-black">Design & Technical Support</p>
        <p className="text-gray-400 text-sm md:text-base mt-1">35€/hour</p>
      </div>
    </section>
  );
}