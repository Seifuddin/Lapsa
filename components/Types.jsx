
"use client";

import Link from "next/link";
import {
  HeartPulse,
  GraduationCap,
  Building2,
  Handshake,
  UserRound,
  BriefcaseBusiness,
  ArrowUpRight,
  Globe2,
} from "lucide-react";

const websiteTypes = [
  {
    number: "01",
    title: "Healthcare Websites",
    description:
      "Professional websites for hospitals, clinics and healthcare providers.",
    icon: HeartPulse,
  },
  {
    number: "02",
    title: "School Websites",
    description:
      "Modern websites for schools, academies and educational institutions.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "Powerful online platforms for startups, SMEs and established businesses.",
    icon: Building2,
  },
  {
    number: "04",
    title: "NGO & Organization Websites",
    description:
      "Digital platforms that communicate missions, projects and impact.",
    icon: Handshake,
  },
  {
    number: "05",
    title: "Portfolio Websites",
    description:
      "Distinctive personal websites for professionals, creatives and brands.",
    icon: UserRound,
  },
  {
    number: "06",
    title: "Corporate Websites",
    description:
      "Professional digital identities for companies and growing institutions.",
    icon: BriefcaseBusiness,
  },
];

export default function WebsiteTypes() {
  return (
    <section className="relative overflow-hidden bg-[#f7f9fc] py-12 sm:py-14 lg:py-16">

      <div className="mx-auto max-w-[1250px] px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end">

          <div className="max-w-[570px]">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#f28c28]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#087eab]">
                What We Create
              </span>
            </div>

            <h2 className="text-[26px] font-bold leading-tight tracking-[-0.04em] text-[#102b40] sm:text-[32px]">
              Websites Built for
              <span className="text-[#087eab]"> Every Ambition.</span>
            </h2>

            <p className="mt-2 max-w-[480px] text-[12px] leading-6 text-[#64748b] sm:text-[13px]">
              From growing businesses to established institutions,
              we create digital experiences designed around your goals.
            </p>

          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-2 text-[12px] font-bold text-[#087eab] transition-colors hover:text-[#f28c28]"
          >
            Discuss Your Project

            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>

        </div>

        {/* WEBSITE CATEGORY GRID */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">

          {websiteTypes.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href="/contact"
                key={item.number}
                className="group relative flex min-h-[142px] flex-col overflow-hidden rounded-xl border border-[#e5ebf1] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#b9d9e8] hover:shadow-[0_12px_30px_rgba(8,47,73,0.08)] sm:min-h-[155px] sm:p-5"
              >

                {/* TOP ROW */}
                <div className="mb-3 flex items-center justify-between">

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#eaf5fa] text-[#087eab] transition-colors duration-300 group-hover:bg-[#087eab] group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </div>

                  <span className="text-[10px] font-semibold tracking-widest text-[#b5c2cd]">
                    {item.number}
                  </span>

                </div>

                {/* CONTENT */}
                <h3 className="text-[12px] font-bold leading-snug text-[#102b40] sm:text-[14px]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-[10px] leading-[1.6] text-[#718096] sm:text-[11px]">
                  {item.description}
                </p>

                {/* HOVER ACCENT */}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#f28c28] transition-all duration-300 group-hover:w-full" />

              </Link>
            );
          })}

        </div>

        {/* COMPACT FOOTER */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e5ebf1] pt-4">

          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#087eab]" />

            <p className="text-[10px] font-medium text-[#64748b] sm:text-[11px]">
              Your business deserves a stronger online presence.
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 text-[10px] font-bold text-[#f28c28] hover:text-[#087eab] sm:text-[11px]"
          >
            Get Started →
          </Link>

        </div>

      </div>
    </section>
  );
}
