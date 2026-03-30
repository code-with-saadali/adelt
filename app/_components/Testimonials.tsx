"use client";

import Image from "next/image";
import { useState, useRef, useCallback, useEffect } from "react";
import { FaLinkedinIn, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const TESTIMONIALS = [
  {
    name: "Andrew Kislov",
    role: "Founder & CEO Emonomy",
    company: ["EMO", "NOMY"],
    text: "ADELT Agency's strategy has fit us perfectly and boosted our confidence. The team excels at project management; they provide clear timelines and meet them ⚡, and they've been flexible with the budget by offering various options. Their creativity, combined with great pricing, stands out. 🔥",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
  {
    name: "Eugene Krasicki",
    role: "CEO Keytom",
    company: ["KEY", "TOM"],
    text: "Working with ADELT team is a great experience for me. By now we have collaborated on different projects for 4 years. The team is extremely proactive, have been exactly on time and have great turnaround time. ADELT approaches projects thoughtfully and delivers solutions according to our needs.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
  },
  {
    name: "Maria Petrova",
    role: "CMO BrightScale",
    company: ["BRIGHT", "SCALE"],
    text: "The ADELT team transformed our brand identity completely. Their attention to detail and creative approach helped us stand out in a crowded market. The results exceeded all our expectations and the collaboration was seamless from start to finish.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
  },
  {
    name: "David Müller",
    role: "CTO Stackform",
    company: ["STACK", "FORM"],
    text: "ADELT delivered a complete web platform for us in record time. The design was modern, responsive, and exactly what we envisioned. Their communication throughout the project was excellent — always responsive and proactive about updates.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
  },
];

const GAP = 24;
const mod = (n: number) => ((n % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;

function Card({ item }: { item: (typeof TESTIMONIALS)[0] }) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-300 group">
      <div className="flex justify-between items-start mb-5">
        <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-orange-400 transition-all duration-300">
          <Image src={item.img} alt={item.name} fill className="object-cover" />
        </div>
        <p className="text-lg font-black tracking-widest text-black leading-tight uppercase text-right">
          {item.company[0]}<br />{item.company[1]}
        </p>
      </div>
      <p className="text-[#444] text-sm leading-relaxed flex-1 mb-5 line-clamp-7">
        {item.text}
      </p>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-sm text-black">{item.name}</span>
          <div className="w-5 h-5 bg-[#0a66c2] rounded flex items-center justify-center shrink-0">
            <FaLinkedinIn color="#fff" size={10} />
          </div>
        </div>
        <p className="text-[#888] text-xs">{item.role}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [start, setStart]       = useState(0);
  const [tx, setTx]             = useState(0);
  const [animated, setAnimated] = useState(false);
  const [busy, setBusy]         = useState(false);
  const [visible, setVisible]   = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const stripRef   = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Intersection observer for fade-in
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const step = useCallback(() => {
    const child = stripRef.current?.children[0] as HTMLElement;
    return (child?.getBoundingClientRect().width ?? 0) + GAP;
  }, []);

  const next = useCallback(() => {
    if (busy) return;
    setBusy(true);
    setAnimated(true);
    setTx(-step()); // move left → next card comes from right
    setTimeout(() => {
      setAnimated(false);
      setTx(0);
      setStart(s => mod(s + 1));
      setBusy(false);
    }, 480);
  }, [busy, step]);

  const prev = useCallback(() => {
    if (busy) return;
    setBusy(true);
    setAnimated(true);
    setTx(step()); // move right → previous card comes from left
    setTimeout(() => {
      setAnimated(false);
      setTx(0);
      setStart(s => mod(s - 1));
      setBusy(false);
    }, 480);
  }, [busy, step]);

  // Mobile: show 1 card, Desktop: show 2 cards
  const strip = isMobile
    ? [0, 1].map(i => TESTIMONIALS[mod(start + i)])
    : [-1, 0, 1, 2].map(i => TESTIMONIALS[mod(start + i)]);

  const cardWidth = isMobile ? "calc(100% - 0px)" : "calc(50% - 12px)";

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fu { animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) both; }
      `}</style>

      <section
        ref={sectionRef}
        className="py-12 sm:py-16 md:py-20 bg-[#F5F4F0] overflow-hidden px-5 md:pl-32 md:pr-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-8 lg:gap-16">

          {/* LEFT */}
          <div className={visible ? "fu" : "opacity-0"}>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-tight text-black mb-4 tracking-tight">
              Kind words from<br />our clients
            </h2>
            <p className="text-[#666] text-sm leading-relaxed mb-8 max-w-sm">
              We won&apos;t just be executors. We&apos;ll be your partners, we promise.
              If you&apos;re not convinced, check out our verified testimonials from around the world about working with us.
            </p>
            <div>
              <p className="text-[1.9rem] font-bold leading-none mb-1.5" style={{ fontFamily: "Georgia,serif" }}>
                C<span className="text-[#e63012]">l</span>utch
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#444]">5.0/5.0</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#e63012">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className={visible ? "fu" : "opacity-0"} style={{ animationDelay: "0.15s" }}>
            <div className="overflow-hidden mb-6">
              <div
                ref={stripRef}
                className="flex"
                style={{
                  gap: GAP,
                  transform: `translateX(${tx}px)`,
                  transition: animated ? "transform 0.48s cubic-bezier(0.77,0,0.18,1)" : "none",
                  willChange: "transform",
                }}
              >
                {strip.map((item, i) => (
                  <div
                    key={i}
                    className="shrink-0"
                    style={{
                      width: cardWidth,
                      minHeight: isMobile ? "auto" : "380px",
                    }}
                  >
                    <Card item={item} />
                  </div>
                ))}
              </div>
            </div>

            {/* Nav buttons */}
            <div className="flex justify-center lg:justify-start gap-4">
              <button
                onClick={prev}
                disabled={busy}
                className="w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:scale-110 active:scale-95 transition-all duration-150 disabled:opacity-40 cursor-pointer"
              >
                <FaArrowLeft size={13} />
              </button>
              <button
                onClick={next}
                disabled={busy}
                className="w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-150 shadow-[0_4px_14px_rgba(249,115,22,0.45)] disabled:opacity-40 cursor-pointer"
              >
                <FaArrowRight size={13} />
              </button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}