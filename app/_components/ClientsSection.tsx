"use client";
import Image from "next/image";

const logos = [
  "https://ik.imagekit.io/msmrd69gi/prodigiwebsite/Frame%2039.png?updatedAt=1756293002452",
  "https://ik.imagekit.io/msmrd69gi/prodigiwebsite/Frame%2034.png?updatedAt=1756293002409",
  "https://ik.imagekit.io/msmrd69gi/prodigiwebsite/Frame%2035.png?updatedAt=1756293002480",
  "https://ik.imagekit.io/msmrd69gi/prodigiwebsite/Frame%2037.png?updatedAt=1756293002338",
  "https://ik.imagekit.io/msmrd69gi/prodigiwebsite/Frame%2033.png?updatedAt=1756293002498",
  "https://ik.imagekit.io/msmrd69gi/prodigiwebsite/Frame%2036.png?updatedAt=1756293002318",
];

export default function ClientsSection() {
  return (
    <section className="w-full py-12 md:py-24 container mx-auto px-5 md:pl-32 md:pr-14">

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight max-w-4xl">
        Helping companies from <br className="hidden sm:block" />
        pre-market to scaling-up stages
      </h2>

      {/* Logos Grid */}
      <div className="mt-10 md:mt-20">
        <div className="grid grid-cols-3 sm:grid-cols-3 md:flex md:flex-wrap md:items-center md:justify-between gap-6 md:gap-10">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition duration-300"
            >
              <Image
                src={logo}
                alt="brand logo"
                width={80}
                height={60}
                className="object-contain "
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}