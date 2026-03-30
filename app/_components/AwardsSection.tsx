"use client";

import React, { useState, useRef, useCallback } from "react";

type Award = {
  title: string;
  year: string;
  org: "awwwards" | "cssda" | "tagline" | "orpetron";
  img: string;
};

const awards: Award[] = [
  { title: "Saapro – Site Of The Day", year: "2025", org: "awwwards", img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=280&fit=crop" },
  { title: "Saapro – Website Of The Day", year: "2025", org: "cssda", img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=280&fit=crop" },
  { title: "Saapro – Silver in Best Industry Website", year: "2025", org: "tagline", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=280&fit=crop" },
  { title: "Saapro – Shortlisted Website of the Year", year: "2025", org: "tagline", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=280&fit=crop" },
  { title: "Saapro – Best International Website", year: "2025", org: "tagline", img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=280&fit=crop" },
  { title: "Startech Awards – Website Of The Day", year: "2024", org: "orpetron", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=280&fit=crop" },
  { title: "Startech Awards – Website Of The Day", year: "2024", org: "cssda", img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=280&fit=crop" },
  { title: "Startech Awards – UI, UX, Innovation Design Award", year: "2024", org: "cssda", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=280&fit=crop" },
  { title: "Startech Awards – Honorable Mention", year: "2024", org: "awwwards", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400&h=280&fit=crop" },
  { title: "Adelt – Honorable Mention", year: "2024", org: "awwwards", img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&h=280&fit=crop" },
];

/* ── Badges ── */
function AwwwardsBadge() {
  return (
    <span className="text-[1rem] md:text-[1.15rem] font-black tracking-tight text-black" style={{ fontFamily: "Georgia, serif" }}>
      awwwards.
    </span>
  );
}

function CssdaBadge() {
  return (
    <svg width="36" height="33" viewBox="0 0 48 44" fill="none">
      <polyline points="6,12 24,2 42,12" stroke="#111" strokeWidth="2.8" strokeLinejoin="round" fill="none" />
      <polyline points="6,12 6,32 24,42 42,32 42,12" stroke="#111" strokeWidth="2.8" strokeLinejoin="round" fill="none" />
      <polygon points="24,10 38,18 38,34 24,42 10,34 10,18" fill="#111" />
      <polyline points="15,26 21,32 33,20" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TaglineBadge() {
  return (
    <span className="flex items-center gap-1">
      <svg width="16" height="18" viewBox="0 0 20 22" fill="none">
        <path d="M10 1 L19 7 L19 17 L10 21 L1 17 L1 7 Z" stroke="#111" strokeWidth="1.6" fill="none" />
        <path d="M7 9 L10 6 L13 9 L10 14 Z" fill="#111" />
        <circle cx="10" cy="6" r="1.5" fill="#e63012" />
      </svg>
      <span className="font-black text-[0.75rem] md:text-[0.95rem] tracking-[0.12em] text-black uppercase" style={{ fontFamily: "'Arial Black', Arial, sans-serif" }}>
        TAGLINE
      </span>
    </span>
  );
}

function OrpetronBadge() {
  return (
    <span className="flex flex-col items-end leading-tight">
      <span className="flex items-center gap-1">
        <svg width="12" height="10" viewBox="0 0 16 14" fill="none">
          <rect x="0" y="0" width="6" height="6" fill="#111" />
          <rect x="8" y="0" width="6" height="6" fill="#111" />
          <rect x="0" y="8" width="6" height="6" fill="#111" />
          <rect x="8" y="8" width="6" height="6" fill="#111" />
        </svg>
        <span className="font-black text-[0.65rem] md:text-[0.82rem] tracking-widest text-black uppercase">
          ORPETRON
        </span>
      </span>
      <span className="text-[0.5rem] md:text-[0.6rem] tracking-wider text-gray-500 uppercase mt-0.5">
        Web Design Awards
      </span>
    </span>
  );
}

const BADGES: Record<Award["org"], React.ReactNode> = {
  awwwards: <AwwwardsBadge />,
  cssda: <CssdaBadge />,
  tagline: <TaglineBadge />,
  orpetron: <OrpetronBadge />,
};

/* ── Main Component ── */
export default function AwardsSection() {
  const [hoveredImg, setHoveredImg] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative w-full bg-white text-black py-12 md:py-20 overflow-hidden px-5 md:pl-32 md:pr-14"
    >
      {/* Floating cursor image — desktop only */}
      <div
        className="pointer-events-none absolute z-50 rounded-xl overflow-hidden shadow-2xl hidden md:block"
        style={{
          width: 320,
          height: 220,
          left: pos.x + 24,
          top: pos.y - 110,
          opacity: hoveredImg ? 1 : 0,
          transform: hoveredImg ? "scale(1) translateY(0)" : "scale(0.92) translateY(8px)",
          transition: "opacity 0.22s ease, transform 0.22s ease",
        }}
      >
        {hoveredImg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hoveredImg} alt="preview" className="w-full h-full object-cover" />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[35%_62%] gap-6 md:gap-10">
        {/* Left */}
        <div className="md:pt-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            Awards
          </h2>
        </div>

        {/* Right */}
        <div className="divide-y divide-gray-200">
          {awards.map((award, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredImg(award.img)}
              onMouseLeave={() => setHoveredImg(null)}
              className="flex items-center justify-between py-4 md:py-5 group transition-colors duration-200 px-1 -mx-1 rounded cursor-pointer"
            >
              {/* Title */}
              <p className="text-sm md:text-lg font-normal text-[#111] flex-1 pr-2 md:pr-4 group-hover:opacity-50 transition-opacity duration-200 leading-snug">
                {award.title}
              </p>

              {/* Year */}
              <span className="text-gray-400 text-sm font-normal shrink-0 w-10 md:w-14 text-right mr-3 md:mr-8 group-hover:opacity-50 transition-opacity duration-200">
                {award.year}
              </span>

              {/* Badge */}
              <div className="shrink-0 w-20 md:w-36 flex justify-end items-center group-hover:opacity-50 transition-opacity duration-200">
                {BADGES[award.org]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}