
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Palette,
  Monitor,
  Printer,
} from "lucide-react";

const services = [
  { label: "Web Design & Development", icon: Monitor },
  { label: "Software Solutions", icon: Code2 },
  { label: "Creative Design", icon: Palette },
  { label: "Digital Printing", icon: Printer },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[500px] h-[min(590px,calc(100svh-80px))] overflow-hidden bg-[#071522] text-white">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/CDG_blog_post_image_01-850x412.jpg"
          alt="Modern digital technology and creative workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* SOLID DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#071522]/65" />

      {/* ADDITIONAL IMAGE CONTRAST */}
      <div className="absolute inset-0 -z-10 bg-black/15" />

      {/* HERO CONTENT */}
      <div className="mx-auto flex w-full max-w-[1500px] items-center px-5 py-16 sm:px-10 lg:px-16">

        <div className="max-w-[850px]">

          {/* BRAND LABEL */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-[2px] w-9 bg-[#f28c28]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/85 sm:text-xs">
              Lapsa Web and Graphics
            </span>
          </motion.div>

          {/* HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="max-w-[850px] text-[clamp(2.8rem,6.5vw,5.8rem)] font-bold leading-[1.04] tracking-[-0.045em]"
          >
            We Build Digital
            <br />

            <span className="text-[#f28c28]">
              Experiences.
            </span>

            <br />

            We Create Impact.
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-[590px] text-sm leading-7 text-white/80 sm:text-base sm:leading-8"
          >
            We combine technology, creative design and digital innovation
            to help businesses build powerful brands, exceptional
            digital experiences and solutions that move them forward.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-[#f28c28] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#101b27] transition-all duration-300 hover:bg-[#ffab52]"
            >
              Let's Build Something
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 border border-white/50 bg-white/5 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/15"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* BRAND STATEMENT */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-9 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-white/35" />

            <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/60 sm:text-[10px]">
              Technology · Creativity · Innovation
            </span>
          </motion.div>

        </div>
      </div>

      {/* BOTTOM SERVICE STRIP */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/15 bg-[#071522]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-y-4 px-5 py-4 sm:px-10 md:grid-cols-4 md:gap-5 lg:px-16 lg:py-5">

          {services.map((service, index) => (
            <div
              key={service.label}
              className={`flex items-center gap-3 ${
                index > 0
                  ? "md:border-l md:border-white/15 md:pl-6"
                  : ""
              }`}
            >
              <service.icon className="h-4 w-4 shrink-0 text-[#f28c28]" />

              <span className="text-[10px] font-medium tracking-wide text-white/85 sm:text-xs">
                {service.label}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 z-10 h-[2px] w-20 bg-[#f28c28]" />

    </section>
  );
}
