import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 inset-0 object-cover w-full h-full object-left"
      >
        <source src="/main_v3.mp4" type="video/mp4" />
      </video>

      {/* Bottom overlay image */}
      <div className="absolute -bottom-10 left-0 w-full z-10">
        <Image
          src="/background.png"
          alt="background"
          width={200}
          height={200}
          className="w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-start md:justify-center md:items-end items-start pt-28 md:pt-0 px-6 md:px-0">
        <div className="w-full md:w-1/2 md:translate-x-12 text-left">
          <p className="text-xs sm:text-sm uppercase text-[#1A1A1A] mb-2 tracking-wide">
            Go-to-market agency
          </p>
          <h1 className="text-[32px] sm:text-[44px] md:text-[58px] text-[#27262B] tracking-tight leading-[1.1]">
            Branding, websites &{" "}
            <br className="hidden sm:block" />
            strategies for startups
          </h1>
        </div>
      </div>
    </section>
  );
}