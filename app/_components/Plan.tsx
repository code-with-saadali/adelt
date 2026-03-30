"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: "Briefing &\nExpress Research",
    days: "1 DAY",
    items: ["Online Interview", "Internal Analysis", "Desk Research"],
    orange: true,
  },
  {
    title: "Go-to-Market\nStrategy",
    days: "4 DAYS",
    items: [
      "Target Audience Research",
      "Unique Selling Proposition",
      "Mission",
      "Product Emotional Message",
      "Tone of Voice",
    ],
    orange: false,
  },
  {
    title: "Branding",
    days: "15+ DAYS",
    items: [
      "3 Design Concepts",
      "Logotype",
      "Color Palette & Fonts",
      "Branding Assets",
      "Brandbook",
    ],
    orange: true,
  },
  {
    title: "Web Design\n& Development",
    days: "20+ DAYS",
    items: [
      "Landing Page (up to 5 screens)",
      "Prototype & Copywriting",
      "Design",
      "Webflow Development",
    ],
    orange: false,
  },
];

const stepNumbers = ["01", "02", "03", "04"];

export default function Plan() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const firstCardRef = useRef(null);
  const headingRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // ❌ Disable GSAP on mobile
    if (window.innerWidth < 768) return;

    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      );

      const container = containerRef.current as HTMLElement | null;
      if (!container) return;

      const gap = 12;
      const containerWidth = container. offsetWidth ;
      const finalCardWidth = (containerWidth - gap * 3) / 4;

      gsap.set(firstCardRef.current, { width: containerWidth });

      const otherCards = gsap.utils.toArray(".other-card");

      gsap.set(otherCards, {
        x: containerWidth,
        opacity: 0,
        width: containerWidth,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2800",
          scrub: 2,
          pin: true,
        },
      });

      tl.to(firstCardRef.current, {
        width: finalCardWidth,
        ease: "expo.inOut",
        duration: 2,
      });

      otherCards.forEach((card, i) => {
        const startTime = 1.2 + i * 0.8;

        tl.to(
          card as Element,
          { x: 0, opacity: 1, ease: "expo.out", duration: 1.5 },
          startTime
        );

        tl.to(
          card as Element,
          { width: finalCardWidth, ease: "expo.inOut", duration: 1.5 },
          startTime
        );
      });

      gsap.fromTo(
        ctaRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full container mx-auto px-5 md:pl-32 md:pr-14 py-10 md:py-20">
      
      {/* ===== Cards Section ===== */}
      <div ref={sectionRef} className="h-auto md:h-screen flex flex-col">
        
        {/* Heading */}
        <div ref={headingRef}>
          <div className="md:text-right">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#aaa99a] mb-1.5">
              Ready go-to-market plan
            </p>
            <div className="w-8 h-0.5 bg-orange-500 rounded ml-auto" />
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-tight">
              From Concept to{" "}
              <span className="italic text-orange-500">Market</span>
              <br />
              in{" "}
              <span className="inline-flex items-center bg-orange-500 text-white font-bold text-sm sm:text-base px-5 py-1.5 rounded-full ml-2">
                20 DAYS
              </span>
            </h1>
          </div>
        </div>

        {/* Cards Row (🔥 MOBILE DRAG ENABLED) */}
        <div
          ref={containerRef}
          className="flex gap-4 overflow-x-auto md:overflow-visible flex-1 pb-10 mt-10
          snap-x snap-mandatory scroll-smooth
          [&::-webkit-scrollbar]:hidden"
        >
          {/* First Card */}
          <div
            ref={firstCardRef}
            className="shrink-0 w-[85%] md:w-auto snap-start bg-linear-to-br from-orange-400 to-orange-600 rounded-2xl flex flex-col justify-between overflow-hidden"
          >
            <div className="p-7 pb-0">
              <span className="text-sm italic text-white/50">
                {stepNumbers[0]}
              </span>
              <h2 className="text-2xl text-white whitespace-pre-line mt-2">
                {cards[0].title}
              </h2>
              <span className="inline-block mt-4 bg-white/20 text-white text-xs px-4 py-1.5 rounded-full">
                {cards[0].days}
              </span>
            </div>

            <ul className="p-7 pt-4 space-y-2">
              {cards[0].items.map((item, i) => (
                <li key={i} className="text-xs text-white/70 uppercase">
                  • {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Other Cards */}
          {cards.slice(1).map((card, i) => (
            <div
              key={i}
              className="other-card shrink-0 w-[85%] md:w-auto snap-start rounded-2xl flex flex-col justify-between overflow-hidden"
              style={{
                background: card.orange
                  ? "linear-gradient(145deg, #fb923c, #ea580c)"
                  : "#ede9e0",
              }}
            >
              <div className="p-7 pb-0">
                <span className="text-sm italic opacity-50">
                  {stepNumbers[i + 1]}
                </span>
                <h2 className="text-xl whitespace-pre-line mt-2">
                  {card.title}
                </h2>
                <span className="inline-block mt-4 bg-black/10 text-xs px-4 py-1.5 rounded-full">
                  {card.days}
                </span>
              </div>

              <ul className="p-7 pt-4 space-y-2">
                {card.items.map((item, j) => (
                  <li key={j} className="text-xs uppercase opacity-70">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div ref={ctaRef} className="relative mt-20 mb-20">
        <div className="relative bg-[#27262B] rounded-xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <h2 className="text-white text-2xl md:text-3xl leading-tight max-w-xl">
            Explore work we’ve <br /> made for our clients
          </h2>

          <button className="bg-[#27262B] hover:bg-[#FF661A] px-5 py-2.5 rounded-full border border-white text-white text-sm tracking-widest flex items-center gap-3">
            OPEN FIGMA
            <span className="w-6 h-6 rounded-full border border-white flex items-center justify-center">
              <FaArrowRight size={10} className="-rotate-45" />
            </span>
          </button>

          {/* Figma Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 -rotate-12">
            <Image src="/figma.webp" alt="figma" width={120} height={50} />
          </div>
        </div>
      </div>
    </div>
  );
}