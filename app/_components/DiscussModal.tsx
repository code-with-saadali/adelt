"use client";
import { useState, useEffect } from "react";
import { IoCloseSharp } from "react-icons/io5";

interface DiscussModalProps {
  onClose: () => void;
}

export default function DiscussModal({ onClose }: DiscussModalProps) {
  const [minBudget, setMinBudget] = useState(5000);
  const [maxBudget, setMaxBudget] = useState(8000);
  const [services, setServices] = useState<string[]>([]);

  // 🔥 Scroll lock for mobile + desktop
  useEffect(() => {
    const scrollY = window.scrollY;
    const body = document.body;

    // Save original styles
    const originalPosition = body.style.position;
    const originalTop = body.style.top;
    const originalWidth = body.style.width;
    const originalOverflow = body.style.overflow;

    // Lock scroll
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      // Restore original styles
      body.style.position = originalPosition;
      body.style.top = originalTop;
      body.style.width = originalWidth;
      body.style.overflow = originalOverflow;
      window.scrollTo(0, scrollY);
    };
  }, []);

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
      <div
        className="bg-[#F5F4F0] w-full max-w-7xl rounded-t-3xl overflow-y-auto max-h-[90vh] relative modal-scroll mx-3"
        style={{
          animation: "slideUp 0.9s cubic-bezier(0.19,1,0.22,1)",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          overscrollBehavior: "contain",
        }}
      >
        <style>{`
          .modal-scroll::-webkit-scrollbar { display: none; }
          @keyframes slideUp {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}</style>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-white flex items-center justify-center hover:opacity-70 transition-opacity z-10"
        >
          <IoCloseSharp size={18} />
        </button>

        {/* Main content (same as before) */}
        <div className="px-4 py-6 sm:px-8 sm:py-10 md:px-16 md:py-12">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl sm:text-5xl font-semibold text-orange-500 mb-3 sm:mb-4">
              Let&apos;s get started
            </h2>
            <p className="text-[#27262B] font-semibold text-sm sm:text-base">
              Fill in the blanks and we&apos;ll respond in one business day.
            </p>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              Just want to chat? Call or email, we&apos;re a nice bunch.
            </p>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 mb-6 md:mb-8">
            <div>
              <label className="block font-semibold text-[#27262B] mb-2 md:mb-3 text-sm md:text-base">
                What&apos;s your name?
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-transparent border-b border-gray-400 pb-2 text-gray-400 placeholder-gray-400 outline-none focus:border-[#27262B] transition-colors text-sm md:text-base"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#27262B] mb-2 md:mb-3 text-sm md:text-base">
                How can we contact you?
              </label>
              <select className="w-full bg-transparent border-b border-gray-400 pb-2 text-gray-400 outline-none focus:border-[#27262B] transition-colors appearance-none cursor-pointer text-sm md:text-base">
                <option>Select one...</option>
                <option>Email</option>
                <option>Phone</option>
                <option>WhatsApp</option>
              </select>
            </div>
          </div>

          {/* Phone */}
          <div className="mb-6 md:mb-8">
            <label className="block font-semibold text-[#27262B] mb-2 md:mb-3 text-sm md:text-base">
              Write your phone
            </label>
            <div className="flex items-center border-b border-gray-400 pb-2 gap-2">
              <span className="text-lg">🇵🇰</span>
              <span className="text-gray-400 text-sm">•</span>
              <input
                type="tel"
                placeholder="Your phone"
                className="bg-transparent text-gray-400 placeholder-gray-400 outline-none w-full text-sm md:text-base"
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6 md:mb-8">
            <label className="block font-semibold text-[#27262B] mb-2 md:mb-3 text-sm md:text-base">
              Your e-mail
            </label>
            <input
              type="email"
              placeholder="example@website.com"
              className="w-full bg-transparent border-b border-gray-400 pb-2 text-gray-400 placeholder-gray-400 outline-none focus:border-[#27262B] transition-colors text-sm md:text-base"
            />
          </div>

          {/* I need */}
          <div className="mb-6 md:mb-8">
            <label className="block font-semibold text-[#27262B] mb-3 md:mb-4 text-sm md:text-base">
              I need
            </label>
            <div className="flex flex-wrap gap-3 md:gap-4">
              {["Branding", "Website", "Strategy", "UX/UI", "Design & Technical Support", "Other"].map(
                (item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={services.includes(item)}
                      onChange={() => toggleService(item)}
                      className="w-4 h-4 accent-orange-500 cursor-pointer"
                    />
                    <span className="text-[#27262B] text-xs sm:text-sm">{item}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Project description */}
          <div className="mb-6 md:mb-8">
            <label className="block font-semibold text-[#27262B] mb-2 md:mb-3 text-sm md:text-base">
              Tell us about your project
            </label>
            <textarea
              rows={4}
              placeholder="Need a new Website? An App? Let us know how we can help."
              className="w-full bg-white border border-gray-200 rounded-xl p-3 md:p-4 text-gray-400 placeholder-gray-400 outline-none focus:border-gray-400 transition-colors resize-none text-sm md:text-base"
            />
          </div>

          {/* Budget slider */}
          <div className="mb-8 md:mb-10">
            <label className="block font-semibold text-[#27262B] mb-1 text-sm md:text-base">
              What&apos;s your budget
            </label>
            <p className="text-gray-500 text-xs sm:text-sm mb-3 md:mb-4">
              A transparent budget will help us ensure expectations are met. Not sure? Ballparks are fine.
            </p>
            <div className="flex gap-8 mb-3">
              <span className="text-sm md:text-base font-medium text-[#27262B]">
                €{minBudget.toLocaleString()}
              </span>
              <span className="text-sm md:text-base font-medium text-[#27262B]">
                €{maxBudget.toLocaleString()}
              </span>
            </div>
            <div className="relative h-4 bg-gray-200 rounded-full">
              <div
                className="absolute h-4 bg-orange-500 rounded-full"
                style={{
                  left: `${(minBudget / 20000) * 100}%`,
                  right: `${100 - (maxBudget / 20000) * 100}%`,
                }}
              />
              <input
                type="range"
                min={0}
                max={20000}
                step={500}
                value={minBudget}
                onChange={(e) =>
                  setMinBudget(Math.min(Number(e.target.value), maxBudget - 500))
                }
                className="absolute w-full h-4 opacity-0 cursor-pointer"
              />
              <input
                type="range"
                min={0}
                max={20000}
                step={500}
                value={maxBudget}
                onChange={(e) =>
                  setMaxBudget(Math.max(Number(e.target.value), minBudget + 500))
                }
                className="absolute w-full h-4 opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Submit button */}
          <button className="w-full bg-[#27262B] text-white py-3 md:py-4 rounded-2xl tracking-widest text-xs sm:text-sm font-medium hover:opacity-80 transition-opacity">
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
}