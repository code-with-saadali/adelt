"use client";

import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function CtaSection() {
  return (
    <section className="relative w-full bg-[#f5f2ee] overflow-hidden min-h-112.5 flex items-center py-16 sm:py-20 rounded-xl px-5 sm:px-10 lg:pl-32 lg:pr-14">
      {/* TEXT CONTENT */}
      <div className="relative z-10 max-w-xl w-full">
        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1a1714] leading-tight tracking-tight mb-4">
          Let&apos;s make
          <br />
          something <span className="text-orange-500">strategic</span>
        </h2>

        {/* Subtext */}
        <p className="text-[#555] text-sm sm:text-base lg:text-lg mb-8 sm:mb-10">
          Kick start a project with us today
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button className="flex items-center justify-center gap-3 bg-[#1a1714] text-white text-[10px] sm:text-xs font-semibold tracking-widest uppercase px-5 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-black transition-colors">
            DISCUSS A PROJECT
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-white/40 flex items-center justify-center">
              <FaArrowUpRightFromSquare size={11} />
            </span>
          </button>

          <button className="flex items-center justify-center gap-3 bg-[#2a2320] text-white text-[10px] sm:text-xs font-semibold tracking-widest uppercase px-5 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-black transition-colors">
            SCHEDULE A CALL
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-white/40 flex items-center justify-center">
              <FaArrowUpRightFromSquare size={11} />
            </span>
          </button>
        </div>
      </div>

      {/* VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          src="https://ik.imagekit.io/msmrd69gi/footer_optimized.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="
            absolute 
            top-0 
            right-0 
            h-full 
            w-full 
            sm:w-auto 
            sm:min-w-[50%] 
            object-cover 
          "
        />
      </div>
    </section>
  );
}
