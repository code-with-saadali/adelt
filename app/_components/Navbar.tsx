"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import DiscussModal from "./DiscussModal";
// import DiscussModal from "./DiscussModal";

const NAV_ITEMS = [
  { label: "OUR CASES", href: "/cases" },
  { label: "REVIEWS", href: "/#reviews" },
  { label: "OUR APPROACH", href: "/#our-approach" },
  { label: "PRICES", href: "/#prices" },
  { label: "BLOG", href: "/blogs" },
];

const SOCIAL_LINKS = [
  { label: "Behance", href: "https://behance.net/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  { label: "Instagram", href: "https://instagram.com/yourusername" },
  { label: "Email", href: "mailto:you@example.com" },
  { label: "WhatsApp", href: "https://wa.me/1234567890" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="absolute top-0 left-0 md:left-24 right-0 z-40 h-28 flex items-center justify-between px-8">
        {/* LOGO */}
        <Link href="/" className="cursor-pointer">
         <Image src="/logo.svg" alt="adelt" width={120} height={40}/>
        </Link>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span className="w-6 h-0.5 bg-black" />
          <span className="w-6 h-0.5 bg-black" />
          <span className="w-6 h-0.5 bg-black" />
        </button>

        {/* DESKTOP CTA */}
        <button
          onClick={() => setOpen(true)}
          className="hidden md:flex bg-[#27262B] px-5 py-2.5 rounded-full text-white text-[15px] items-center gap-2"
        >
          Schedule a call
          <FaArrowRight size={12} className="-rotate-45" />
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-full z-50 bg-white flex flex-col px-8 py-8
        transform transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]
        ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* TOP BAR */}
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-[42px] font-medium tracking-tight text-[#27262B]">
            adelt
          </h1>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-2xl text-[#27262B] hover:opacity-60 transition"
          >
            ✕
          </button>
        </div>

        {/* NAV LINKS */}
        <nav className="flex flex-col gap-5 flex-1">
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="text-[22px] text-[#27262B] hover:opacity-60 transition"
            >
              {label}
            </Link>
          ))}

          {/* CTA */}
          <button
            onClick={() => {
              setMobileOpen(false);
              setOpen(true);
            }}
            className="mt-10 flex items-center justify-center gap-3 px-6 py-3 rounded-full text-white text-xs tracking-widest"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            SCHEDULE A CALL
            <span className="w-7 h-7 rounded-full border border-white flex items-center justify-center">
              ↗
            </span>
          </button>
        </nav>

        {/* SOCIAL LINKS */}
        <div className="flex gap-4 mt-10 text-sm text-gray-500">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {open && <DiscussModal onClose={() => setOpen(false)} />}
    </>
  );
}