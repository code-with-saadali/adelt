"use client";
import { useState } from "react";
// import DiscussModal from "./DiscussModal"; // agar modal use karna hai to uncomment karein

// ---------- Icons (consistent size 15x15, fill currentColor) ----------
const BehanceIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="15"
    height="15"
    fill="currentColor"
  >
    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.2.836 1.983 2.110 1.983.771 0 1.286-.39 1.540-1h3.106zm-3.066-3.75c-.123-1.097-.75-1.99-1.920-1.99-1.195 0-1.892.91-1.99 1.99h3.91zM7.512 12.374c1.096-.21 1.876-.93 1.876-2.065C9.388 8.447 8.049 7.5 6.21 7.5H1v9h5.454c1.93 0 3.386-1.02 3.386-2.89 0-1.207-.73-1.96-2.328-2.236zM3.5 9.5h2.2c.78 0 1.38.32 1.38 1.06 0 .77-.55 1.1-1.38 1.1H3.5V9.5zm2.45 5.5H3.5v-2.25h2.45c.9 0 1.5.35 1.5 1.1 0 .8-.6 1.15-1.5 1.15z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ---------- Data ----------
const NAV_ITEMS = [
  { label: "OUR CASES", href: "/cases" },
  { label: "REVIEWS", href: "/#reviews" },
  { label: "OUR APPROACH", href: "/#our-approach" },
  { label: "PRICES", href: "/#prices" },
  { label: "BLOG", href: "/blogs" },
];

const SOCIAL_LINKS = [
  { Icon: BehanceIcon, label: "Behance", href: "https://behance.net/yourusername" },
  { Icon: LinkedInIcon, label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  { Icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/yourusername" },
  { Icon: MailIcon, label: "Email", href: "mailto:you@example.com" },
  { Icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/1234567890" },
];

// ---------- Component ----------
export default function Sidebar() {
  const [open, setOpen] = useState(false);
  // const [modalOpen, setModalOpen] = useState(false);

  return (
    <div
      className="hidden md:flex fixed top-0 left-0 h-full z-50 overflow-hidden"
      style={{
        width: open ? "350px" : "72px",
        backgroundColor: open ? "#F5F4F0" : "#27262B",
        transition:
          "width 0.6s cubic-bezier(0.77,0,0.175,1), background-color 0.4s ease",
      }}
    >
      {/* Toggle button column */}
      <div className="shrink-0 flex items-center justify-center" style={{ width: "72px" }}>
        {open ? (
          <button
            onClick={() => setOpen(false)}
            className="text-2xl font-light leading-none hover:opacity-40 transition-opacity cursor-pointer"
            style={{ color: "#1a1a1a" }}
            aria-label="Close"
          >
            ✕
          </button>
        ) : (
          <button
            onClick={() => setOpen(true)}
            className="flex flex-col gap-1.5 cursor-pointer"
            aria-label="Open menu"
          >
            <span className="block w-6 h-0.5 bg-white rounded-full" />
            <span className="block w-6 h-0.5 bg-white rounded-full" />
            <span className="block w-6 h-0.5 bg-white rounded-full" />
          </button>
        )}
      </div>

      {/* Divider */}
      <div
        className="shrink-0 h-screen"
        style={{
          width: "0.5px",
          backgroundColor: "#DBDAD4",
          opacity: open ? 1 : 0,
          transition: `opacity 0.3s ease ${open ? "0.3s" : "0s"}`,
        }}
      />

      {/* Right content */}
      <div
        className="flex flex-col justify-between py-10 mx-10"
        style={{
          width: "298px",
          opacity: open ? 1 : 0,
          transition: `opacity 0.3s ease ${open ? "0.3s" : "0s"}`,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {/* Logo */}
        <h1 className="text-5xl tracking-tighter text-[#27262B]">adelt</h1>

        {/* Nav + CTA */}
        <nav className="flex flex-col gap-1.5">
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-[17px] text-[#27262B] hover:opacity-80 transition-opacity"
            >
              {label}
            </a>
          ))}

          <button
            onClick={() => {
              // setModalOpen(true);
              console.log("Open schedule modal");
            }}
            className="mt-6 flex items-center gap-3 self-start px-6 py-2.5 rounded-full text-white text-[0.72rem] tracking-widest font-medium hover:opacity-80 transition-opacity whitespace-nowrap"
            style={{
              backgroundColor: "#1a1a1a",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            SCHEDULE A CALL
            <span className="w-7 h-7 rounded-full border border-white flex items-center justify-center text-sm">
              ↗
            </span>
          </button>
        </nav>

        {/* Social icons */}
        <div className="flex gap-2 justify-end">
          {SOCIAL_LINKS.map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:opacity-70 transition-opacity"
              style={{ backgroundColor: "#1a1a1a" }}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}