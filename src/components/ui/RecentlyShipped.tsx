"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { EncryptedText } from "@/components/ui/encrypted-text";

function BentoCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Silky scroll-linked scaling: starts at 0.94, gently reaches 1.0, and glides down to 0.94 on exit
  const scale = useTransform(
    scrollYProgress,
    [0, 0.28, 0.72, 1],
    [0.94, 1, 1, 0.94]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    [0.78, 1, 1, 0.78]
  );

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      className={`w-full ${className}`}
    >
      {/* 
        Hover animation with smooth spring deceleration curve in BOTH directions
        (no abrupt snap/punch on mouseleave)
      */}
      <motion.div
        whileHover={{ scale: 1.014 }}
        transition={{
          type: "spring",
          stiffness: 110,
          damping: 18,
          mass: 0.9,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function RecentlyShipped() {
  const card1Ref = useRef<HTMLDivElement>(null);
  const card1InView = useInView(card1Ref, { once: false, amount: 0.15 });

  const card2Ref = useRef<HTMLDivElement>(null);
  const card2InView = useInView(card2Ref, { once: false, amount: 0.15 });

  const card3Ref = useRef<HTMLDivElement>(null);
  const card3InView = useInView(card3Ref, { once: false, amount: 0.15 });

  const CARD_DURATION_MS = 650;

  return (
    <section id="skills" className="w-full pt-12 sm:pt-20 pb-16 sm:pb-28 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading with 450 weight and clean spacing */}
        <h2
          className="text-heading-section text-white mb-8 sm:mb-14 tracking-tight whitespace-nowrap sm:whitespace-normal sm:text-balance"
          style={{
            fontFamily: "var(--font-geist-sans), sans-serif",
            fontSize: "clamp(26px, 6.2vw, 53px)",
            lineHeight: "1.1",
            letterSpacing: "-2px",
            fontWeight: 450,
          }}
        >
          <EncryptedText
            text="Skills & Architecture"
            encryptedClassName="text-zinc-600"
            revealedClassName="text-white"
            durationMs={600}
          />
        </h2>

        {/* Bento Grid with smooth spring physics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-4 items-stretch">
          {/* Card 1: Full/Stack */}
          <BentoCard className="flex">
            <div
              ref={card1Ref}
              className="w-full h-full rounded-2xl border border-white/[0.08] hover:border-white/[0.18] bg-[#000000] p-5 sm:p-6 lg:p-6.5 flex flex-col justify-center min-h-[130px] sm:min-h-[150px] lg:min-h-[160px] relative overflow-hidden group transition-colors duration-500"
            >
              <h3
                className="text-xl sm:text-2xl lg:text-[24px] text-white font-medium-450 tracking-tight mb-2 sm:mb-2.5"
                style={{
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
              >
                <EncryptedText
                  text="Full/Stack"
                  encryptedClassName="text-zinc-600"
                  revealedClassName="text-white"
                  inView={card1InView}
                  durationMs={CARD_DURATION_MS}
                />
              </h3>
              <p
                className="text-zinc-400 text-sm sm:text-base font-normal leading-normal sm:leading-relaxed w-full"
                style={{
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
              >
                <EncryptedText
                  text="Architecting scalable, production-grade full-stack web applications with modern frontend and backend infrastructure."
                  encryptedClassName="text-zinc-600"
                  revealedClassName="text-zinc-400"
                  inView={card1InView}
                  durationMs={CARD_DURATION_MS}
                />
              </p>
            </div>
          </BentoCard>

          {/* Card 2: Frontend & UI */}
          <BentoCard className="flex">
            <div
              ref={card2Ref}
              className="w-full h-full rounded-2xl border border-white/[0.08] hover:border-white/[0.18] bg-[#000000] p-5 sm:p-6 lg:p-6.5 flex flex-col justify-center min-h-[130px] sm:min-h-[150px] lg:min-h-[160px] relative overflow-hidden group transition-colors duration-500"
            >
              <h3
                className="text-xl sm:text-2xl lg:text-[24px] text-white font-medium-450 tracking-tight mb-2 sm:mb-2.5"
                style={{
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
              >
                <EncryptedText
                  text="Frontend & UI"
                  encryptedClassName="text-zinc-600"
                  revealedClassName="text-white"
                  inView={card2InView}
                  durationMs={CARD_DURATION_MS}
                />
              </h3>
              <p
                className="text-zinc-400 text-sm sm:text-base font-normal leading-normal sm:leading-relaxed w-full"
                style={{
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
              >
                <EncryptedText
                  text="Developing fast, interactive, and responsive user interfaces with modern Next.js, React, and clean motion design."
                  encryptedClassName="text-zinc-600"
                  revealedClassName="text-zinc-400"
                  inView={card2InView}
                  durationMs={CARD_DURATION_MS}
                />
              </p>
            </div>
          </BentoCard>

          {/* Card 3: Database & API */}
          <BentoCard className="flex">
            <div
              ref={card3Ref}
              className="w-full h-full rounded-2xl border border-white/[0.08] hover:border-white/[0.18] bg-[#000000] p-5 sm:p-6 lg:p-6.5 flex flex-col justify-center min-h-[130px] sm:min-h-[150px] lg:min-h-[160px] relative overflow-hidden group transition-colors duration-500"
            >
              <h3
                className="text-xl sm:text-2xl lg:text-[24px] text-white font-medium-450 tracking-tight mb-2 sm:mb-2.5"
                style={{
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
              >
                <EncryptedText
                  text="Database & API"
                  encryptedClassName="text-zinc-600"
                  revealedClassName="text-white"
                  inView={card3InView}
                  durationMs={CARD_DURATION_MS}
                />
              </h3>
              <p
                className="text-zinc-400 text-sm sm:text-base font-normal leading-normal sm:leading-relaxed w-full"
                style={{
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
              >
                <EncryptedText
                  text="Designing performant database schemas, optimized queries, and secure API integrations with PostgreSQL and Node."
                  encryptedClassName="text-zinc-600"
                  revealedClassName="text-zinc-400"
                  inView={card3InView}
                  durationMs={CARD_DURATION_MS}
                />
              </p>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
