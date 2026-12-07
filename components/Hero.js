
"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const features = [
  { icon: "◇", title: "Creative Excellence" },
  { icon: "ϟ", title: "Fast & Reliable" },
  { icon: "⬡", title: "Trusted Partner" },
];

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section
      className="relative isolate flex min-h-[700px] flex-col overflow-hidden bg-[#061321] text-white sm:min-h-[680px] lg:min-h-[660px]"
      style={{
        backgroundImage: "url('/images/lapsa-hero-background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* BACKGROUND OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#061321]/45" />

      {/* LEFT-SIDE TEXT READABILITY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061321]/95 via-[#061321]/85 via-[43%] to-[#061321]/10" />

      {/* NAVIGATION */}
      <header className="hidden relative z-30 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-[5.5%]">
        <div className="flex h-[82px] items-center justify-between border-b border-white/[0.12] lg:h-[94px]">

          {/* LOGO */}
          <Link
            href="/"
            aria-label="Lapsa Web and Graphics home"
            className="flex shrink-0 flex-col"
          >
            <span className="text-[29px] font-semibold leading-none tracking-[0.12em] sm:text-[34px]">
              L<span className="text-[#ff7900]">A</span>PSA
            </span>

            <span className="mt-1 text-[8px] font-medium tracking-[0.36em] text-white/80 sm:text-[9px]">
              WEB AND GRAPHICS
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-10">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-3 text-[14px] font-medium transition-colors duration-300 hover:text-[#ff7900] xl:text-[15px] ${
                  index === 0 ? "text-white" : "text-white/85"
                }`}
              >
                {item.label}

                {index === 0 && (
                  <span className="absolute -bottom-[2px] left-0 h-[3px] w-full bg-[#ff7900]" />
                )}
              </Link>
            ))}
          </nav>

          {/* CONTACT BUTTON */}
          <Link
            href="/contact"
            className="hidden h-[44px] items-center gap-4 rounded-full border border-white/65 px-6 text-[13px] font-semibold transition-all duration-300 hover:border-[#ff7900] hover:bg-[#ff7900] hover:text-[#061321] lg:flex"
          >
            Let's Talk
            <span className="text-lg text-[#ff7900]">→</span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-full border border-white/30 lg:hidden"
          >
            <span
              className={`h-[2px] w-5 bg-white transition-transform ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-5 bg-white transition-transform ${
                menuOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <nav className="absolute left-4 right-4 top-[74px] rounded-xl border border-white/10 bg-[#091a2b] p-5 shadow-2xl lg:hidden">
            <div className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-white/[0.08] py-3 text-sm text-white/85 hover:text-[#ff7900]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex h-11 items-center justify-center rounded-full bg-[#ff7900] text-sm font-bold text-[#061321]"
              >
                Let's Talk →
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="relative mx-auto flex w-full max-w-[1600px] flex-1 items-center px-5 py-9 sm:px-8 sm:py-10 lg:px-12 lg:py-7 xl:px-[5.5%]">
        <div className="w-full max-w-[790px]">

          {/* EYEBROW */}
          <div className="mb-5 flex items-center gap-4">
            <span className="h-[3px] w-12 shrink-0 bg-[#ff7900]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:text-[12px] sm:tracking-[0.2em]">
              Innovation
              <span className="mx-2 text-[#ff7900]">•</span>
              Creativity
              <span className="mx-2 text-[#ff7900]">•</span>
              Impact
            </p>
          </div>

          {/* HEADLINE */}
          <h1 className="max-w-[790px] text-[clamp(2.45rem,5.4vw,5.3rem)] font-bold leading-[0.99] tracking-[-0.055em]">
            <span className="block">Design That</span>

            <span className="block text-[#ff7900]">
              Moves.
            </span>

            <span className="mt-1 block">
              Technology That
            </span>

            <span className="block">
              Moves You{" "}
              <span className="text-[#0797f5]">
                Forward.
              </span>
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-5 max-w-[550px] text-[13px] leading-[1.7] text-white/85 sm:text-[15px]">
            We bring creativity and technology together to build
            exceptional websites, digital solutions and visual
            identities that help ambitious businesses grow.
          </p>

          {/* BUTTONS */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7">
            <Link
              href="/contact"
              className="group inline-flex h-[50px] items-center justify-center gap-5 rounded-full bg-[#ff7900] px-7 text-[12px] font-bold text-[#071321] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff941f] sm:h-[54px] sm:px-8 sm:text-[13px]"
            >
              Let's Create Something

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/portfolio"
              className="group inline-flex h-[50px] items-center gap-3 rounded-full border border-white/65 px-5 text-[12px] font-semibold text-white transition-all duration-300 hover:border-[#0797f5] hover:bg-white/10 sm:h-[54px] sm:px-6 sm:text-[13px]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 text-[10px] group-hover:border-[#0797f5] group-hover:text-[#0797f5]">
                ▶
              </span>

              Watch Our Work
            </Link>
          </div>
        </div>
      </main>

      {/* FEATURE STRIP */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-6 sm:px-8 sm:pb-7 lg:px-12 xl:px-[5.5%]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/30 pt-4 sm:gap-x-9 sm:pt-5">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`flex items-center gap-3 ${
                index !== 0
                  ? "sm:border-l sm:border-white/35 sm:pl-7"
                  : ""
              }`}
            >
              <span className="text-[27px] leading-none text-[#ff7900]">
                {feature.icon}
              </span>

              <span className="whitespace-nowrap text-[10px] font-semibold text-white/90 sm:text-[12px]">
                {feature.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 h-[3px] w-24 bg-[#ff7900]" />
    </section>
  );
}
