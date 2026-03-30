import { SiBehance } from "react-icons/si";
import { FaInstagram, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { TbLetterC } from "react-icons/tb";

export default function Footer() {
  return (
    <footer className="bg-[#27262B] text-white w-full px-5 md:pl-32 md:pr-14 py-14 lg:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

        {/* LOGO */}
        <div className="shrink-0">
          <h1 className="text-[80px] sm:text-[120px] lg:text-[160px] font-bold leading-none tracking-tight text-[#f0eee9]">
            adelt
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 lg:gap-20 lg:pb-4 text-sm">

          {/* NAV LINKS */}
          <div className="flex flex-col gap-1">
            <span className="text-[#f0eee9] font-medium cursor-pointer hover:text-white transition-colors">
              Services
            </span>
            <span className="text-[#c8c6c1] cursor-pointer hover:text-white transition-colors">
              Our works
            </span>
            <span className="text-[#c8c6c1] cursor-pointer hover:text-white transition-colors">
              Plans
            </span>
          </div>

          {/* ADDRESS */}
          <div className="text-[#c8c6c1]">
            <p className="text-[#f0eee9] font-semibold mb-1">Barcelona, Spain</p>
            <p>C/ de Cristóbal de Moura,</p>
            <p>49, Sant Martí</p>
            <p>08019</p>
            <p className="mt-3">+34675389458</p>
            <p>business@adelt.io</p>
          </div>

          {/* SOCIAL + COPYRIGHT */}
          <div className="flex flex-col justify-between min-w-30">

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-[#c8c6c1]">
              <TbLetterC
                size={18}
                className="cursor-pointer hover:text-white transition-colors"
                title="Clubhouse"
              />
              <SiBehance
                size={18}
                className="cursor-pointer hover:text-white transition-colors"
                title="Behance"
              />
              <FaInstagram
                size={17}
                className="cursor-pointer hover:text-white transition-colors"
                title="Instagram"
              />
              <FaWhatsapp
                size={17}
                className="cursor-pointer hover:text-white transition-colors"
                title="WhatsApp"
              />
              <FaLinkedinIn
                size={17}
                className="cursor-pointer hover:text-white transition-colors"
                title="LinkedIn"
              />
            </div>

            {/* Copyright */}
            <p className="text-[#888784] text-xs mt-10 text-right">
              © adelt 2025
            </p>

          </div>
        </div>
      </div>
    </footer>
  );
}