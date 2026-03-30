"use client";

import Image from "next/image";
import { FaLinkedinIn, FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function CeoSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20 px-5 md:pl-32 md:pr-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-20">

        {/* ── LEFT ── */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black leading-tight tracking-tight mb-8 md:mb-12">
            And a few words<br />from CEO
          </h2>

          {/* CEO Card */}
          <div className="flex flex-col gap-3">
            <div className="relative w-full md:w-[40%] h-60 md:h-75 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop&crop=face"
                alt="Anastasia Dontsova"
                fill
                className="object-cover object-top"
              />
              {/* LinkedIn badge */}
              <div className="absolute bottom-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md">
                <FaLinkedinIn size={15} className="text-[#0a66c2]" />
              </div>
            </div>
            <div className="mt-1">
              <p className="text-base md:text-lg font-semibold text-black">Anastasia Dontsova</p>
              <p className="text-gray-400 text-sm">CEO adelt</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="flex flex-col gap-4 md:pt-28">

          {/* Chat bubble 1 */}
          <div className="bg-[#f5f4f0] rounded-3xl rounded-tl-sm px-5 md:px-7 py-5 md:py-6 w-full max-w-xl">
            <p className="text-[#222] text-sm sm:text-base md:text-lg leading-relaxed">
              At ADELT we&apos;re passionate about weaving together standout
              marketing strategies, creating memorable branding, and
              delivering sleek web designs 💥
            </p>
          </div>

          {/* Chat bubble 2 */}
          <div className="bg-[#f5f4f0] rounded-3xl rounded-tl-sm px-5 md:px-7 py-4 w-full max-w-xl">
            <p className="text-[#222] text-sm sm:text-base md:text-lg">
              Can&apos;t wait to start your project!
            </p>
          </div>

          {/* CTA card */}
          <div className="bg-orange-500 rounded-3xl px-6 md:px-8 py-6 md:py-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5 w-full max-w-xl">
            <p className="text-white text-xl md:text-2xl leading-snug">
              Book a trial 15-min workshop for your business
            </p>
            <button className="shrink-0 flex items-center gap-3 bg-white text-black text-xs font-semibold tracking-widest uppercase px-5 py-3 rounded-full hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap w-full sm:w-auto justify-center">
              SCHEDULE A CALL
              <span className="w-7 h-7 rounded-full border border-black flex items-center justify-center">
                <FaArrowUpRightFromSquare size={11} />
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}