"use client";

import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  SiTelegram,
  SiGithub,
  SiSpotify,
  SiTiktok,
} from "@icons-pack/react-simple-icons";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { useInView } from "motion/react";

const PERSONAL_INFO = [
  { label: "Age", value: "14 years old" },
  { label: "Country", value: "Kazakhstan" },
  { label: "City", value: "Almaty" },
  { label: "Languages", value: "Russian, English" },
];

const SOCIAL_LINKS = [
  {
    name: "Telegram",
    handle: "@wmexu",
    url: "https://t.me/wmexu",
    icon: SiTelegram,
  },
  {
    name: "GitHub",
    handle: "@wmexu",
    url: "https://github.com/wmexu",
    icon: SiGithub,
  },
  {
    name: "Spotify",
    handle: "@wmexu",
    url: "https://open.spotify.com/user/31atfhtz73vilsv5m76vibyh4k2q?si=Co76CSBMSjG9jD_i0LftzQ&utm_source=copy-link&sci=spotify%3Acard-config%3A1ysXA8F42rIHpJyhdj6CCc",
    icon: SiSpotify,
  },
  {
    name: "TikTok",
    handle: "@wmexu",
    url: "https://www.tiktok.com/@wmexu",
    icon: SiTiktok,
  },
];

const GITHUB_STATS = [
  { label: "Private repositories", value: "14" },
  { label: "Public repositories", value: "3" },
  { label: "Active from", value: "2024" },
];

export default function AboutMe() {
  const aboutHeadingRef = useRef<HTMLHeadingElement>(null);
  const isAboutInView = useInView(aboutHeadingRef, { once: false, amount: 0.2 });

  const githubHeadingRef = useRef<HTMLHeadingElement>(null);
  const isGithubInView = useInView(githubHeadingRef, { once: false, amount: 0.2 });

  return (
    <section id="about" className="w-full pt-16 sm:pt-28 pb-12 sm:pb-20 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ================= ABOUT ME ================= */}
        <div>
          <h1
            ref={aboutHeadingRef}
            className="text-heading-section text-white mb-8 sm:mb-14 tracking-tight whitespace-nowrap sm:whitespace-normal sm:text-balance"
          >
            <EncryptedText
              text="About me"
              encryptedClassName="text-zinc-600"
              revealedClassName="text-white"
              inView={isAboutInView}
              durationMs={600}
            />
          </h1>

          {/* Minimalist Personal Info with bold presence matching Github section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] mb-14 sm:mb-20">
            {PERSONAL_INFO.map((item, index) => (
              <div
                key={item.label}
                className={`py-6 sm:py-8 ${
                  index === 0 ? "sm:pl-0 sm:pr-6" : "sm:px-6"
                } ${
                  index === PERSONAL_INFO.length - 1 ? "sm:pr-0" : ""
                } flex flex-col justify-center`}
              >
                <span className="text-xs sm:text-sm uppercase tracking-wider text-zinc-500 font-normal mb-2 sm:mb-3">
                  {item.label}
                </span>
                <span className="text-white text-2xl sm:text-3xl lg:text-4xl font-medium-450 tracking-tight">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Social Media Sub-section */}
          <div className="mb-20 sm:mb-28">
            <div className="flex items-center gap-2 mb-5 sm:mb-7">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-zinc-400 font-normal">
                My Social Media
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
              {SOCIAL_LINKS.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group py-6 sm:py-8 ${
                      index === 0 ? "sm:pl-0 sm:pr-6" : "sm:px-6"
                    } ${
                      index === SOCIAL_LINKS.length - 1 ? "sm:pr-0" : ""
                    } flex items-center justify-between hover:bg-white/[0.02] transition-colors select-none`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full border border-white/[0.12] bg-zinc-950 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/[0.3] transition-colors shrink-0">
                        <Icon className="w-5 h-5" color="currentColor" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs sm:text-sm uppercase tracking-wider text-zinc-500 mb-0.5">
                          {social.name}
                        </span>
                        <span className="text-white text-xl sm:text-2xl font-medium-450 tracking-tight group-hover:text-zinc-200 transition-colors">
                          {social.handle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= GITHUB ================= */}
        <div>
          <h1
            ref={githubHeadingRef}
            className="text-heading-section text-white mb-8 sm:mb-14 tracking-tight whitespace-nowrap sm:whitespace-normal sm:text-balance"
          >
            <EncryptedText
              text="Github"
              encryptedClassName="text-zinc-600"
              revealedClassName="text-white"
              inView={isGithubInView}
              durationMs={600}
            />
          </h1>

          {/* Minimalist GitHub metrics with clean hairline dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {GITHUB_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`py-6 sm:py-8 ${
                  index === 0 ? "sm:pl-0 sm:pr-8" : "sm:px-8"
                } ${
                  index === GITHUB_STATS.length - 1 ? "sm:pr-0" : ""
                } flex flex-col justify-center`}
              >
                <span className="text-xs sm:text-sm uppercase tracking-wider text-zinc-500 font-normal mb-2 sm:mb-3">
                  {stat.label}
                </span>
                <span className="text-white text-3xl sm:text-4xl lg:text-5xl font-medium-450 tracking-tight">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
