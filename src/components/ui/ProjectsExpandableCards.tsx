"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { useLenis } from "lenis/react";
import { AlertCircle } from "lucide-react";

interface ProjectCard {
  title: string;
  description: string;
  category: string;
  iconSrc: string;
  heroSrc: string;
  ctaText: string;
  ctaLink?: string;
  isUnavailable?: boolean;
  content: string;
}

const PROJECTS: ProjectCard[] = [
  {
    title: "Koma Auto",
    description: "Automotive Parts Shop",
    category: "Almaty, Kazakhstan",
    iconSrc: "/projects/koma-auto-icon.png",
    heroSrc: "/projects/koma-auto-hero.jpg",
    ctaText: "Visit",
    ctaLink: "https://koma.com.kz",
    isUnavailable: false,
    content:
      "Koma Auto, a leading auto parts retailer based in Almaty, is dedicated to providing reliable components for Hyundai, Kia, and Chevrolet vehicles. Located in the Car City shopping center (1st tier, Boutique 111), the store offers an extensive catalog of over 17,000 items, ranging from OEM parts by Mobis and Hi-Q to essential maintenance components and fast delivery across Kazakhstan.\n\nTheir inventory covers everything from brake pads, shock absorbers, and starters to fuel injectors, sensors, and filters, ensuring drivers find exact matches by part name, OEM number, or VIN lookup. With a commitment to quality service, convenient payment options, and expert online consultation, Koma Auto has established itself as a trusted automotive partner for car owners nationwide.",
  },
  {
    title: "XAS Diagnostics",
    description: "EV Cars Software",
    category: "Automotive & EV Utility",
    iconSrc: "/projects/xas-icon.png",
    heroSrc: "/projects/xas-hero.png",
    ctaText: "Visit",
    isUnavailable: true,
    content:
      "XAS Diagnostic Software, a specialized diagnostic and customization tool built for modern Chinese electric and hybrid vehicles—including BYD, Changan, Li Auto (Lixiang), and Avatr—is designed to unlock the full potential of your vehicle's infotainment system. Engineered for seamless performance, it delivers full interface localization, regional navigation support, and direct app integration tailored specifically for drivers in Kazakhstan and the CIS.\n\nThe app streamlines everything from master account activation, Russian UI, and 4G/SIM configuration to over-the-air (OTA) update management and third-party installations like Yandex Navigator and Spotify. With a focus on system stability, safe one-click setup, and clean dark-mode ergonomics, XAS Diagnostic Software serves as an essential digital companion for EV owners.",
  },
];

export function ProjectsExpandableCards() {
  const [active, setActive] = useState<ProjectCard | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const lenis = useLenis();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    if (active) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
      setToastMessage(null);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [active, lenis]);

  useOutsideClick(ref, () => {
    setActive(null);
  });

  const handleCtaClick = (card: ProjectCard, e: React.MouseEvent) => {
    e.stopPropagation();
    if (card.isUnavailable) {
      e.preventDefault();
      setToastMessage("The page is currently unavailable.");
      return;
    }
    if (card.ctaLink) {
      window.open(card.ctaLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      {/* Modal and Dimmed Overlay portal-mounted to body to escape any parent z-index and stay above navbar */}
      {mounted &&
        createPortal(
          <>
            <AnimatePresence>
              {active && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  data-lenis-prevent="true"
                  onClick={() => setActive(null)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-md h-full w-full z-[99998]"
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {active ? (
                <div
                  data-lenis-prevent="true"
                  className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto overscroll-contain"
                >
                  <motion.div
                    layoutId={`card-${active.title}-${id}`}
                    ref={ref}
                    className="w-full max-w-[620px] max-h-[88vh] my-auto flex flex-col bg-[#0a0a0a] border border-white/[0.14] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative"
                    style={{
                      fontFamily: "var(--font-geist-sans), sans-serif",
                    }}
                  >
                    {/* Close Button: fully visible and safe from top edge */}
                    <button
                      className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 flex items-center justify-center bg-black/75 hover:bg-black text-white border border-white/20 rounded-full h-8 w-8 transition-colors backdrop-blur-sm cursor-pointer shadow-lg"
                      onClick={() => setActive(null)}
                      aria-label="Close modal"
                    >
                      <CloseIcon />
                    </button>

                    {/* Hero Image */}
                    <motion.div
                      layoutId={`image-${active.title}-${id}`}
                      className="w-full h-60 sm:h-72 relative bg-zinc-950 overflow-hidden shrink-0 border-b border-white/[0.08]"
                    >
                      <img
                        src={active.heroSrc}
                        alt={active.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </motion.div>

                    {/* Modal Body */}
                    <div className="p-6 sm:p-8 flex flex-col overflow-y-auto overscroll-contain">
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <div>
                          <motion.h3
                            layoutId={`title-${active.title}-${id}`}
                            className="text-2xl sm:text-3xl text-white font-medium-450 tracking-tight"
                          >
                            {active.title}
                          </motion.h3>
                          <motion.p
                            layoutId={`description-${active.description}-${id}`}
                            className="text-zinc-400 text-sm sm:text-base font-normal mt-1"
                          >
                            {active.category}
                          </motion.p>
                        </div>

                        <motion.button
                          layoutId={`button-${active.title}-${id}`}
                          onClick={(e) => handleCtaClick(active, e)}
                          className="px-6 py-2.5 text-sm rounded-full font-medium-450 bg-white text-black hover:bg-zinc-200 transition-colors shadow-sm shrink-0 cursor-pointer"
                        >
                          {active.ctaText}
                        </motion.button>
                      </div>

                      {/* Error Toast Notification if page unavailable */}
                      <AnimatePresence>
                        {toastMessage && (
                          <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            className="mb-4 px-4 py-2.5 rounded-xl border border-red-500/30 bg-red-950/40 text-red-200 text-xs sm:text-sm flex items-center gap-2.5"
                          >
                            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                            <span>{toastMessage}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Expanded Content Text */}
                      <div className="text-zinc-300 text-sm sm:text-base leading-relaxed space-y-4 pt-2">
                        {active.content.split("\n\n").map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              ) : null}
            </AnimatePresence>
          </>,
          document.body
        )}

      {/* Collapsed Standard List Matching wmexu Hairline Divider Design */}
      <div className="w-full border-y border-white/[0.08] divide-y divide-white/[0.08]">
        {PROJECTS.map((card) => (
          <motion.div
            layoutId={`card-${card.title}-${id}`}
            key={`card-${card.title}-${id}`}
            onClick={() => setActive(card)}
            className="py-5 sm:py-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors cursor-pointer select-none group"
            style={{
              fontFamily: "var(--font-geist-sans), sans-serif",
            }}
          >
            <div className="flex items-center gap-4 sm:gap-5">
              <motion.div
                layoutId={`image-${card.title}-${id}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.1] shrink-0 flex items-center justify-center p-1 group-hover:border-white/[0.25] transition-colors"
              >
                <img
                  src={card.iconSrc}
                  alt={card.title}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <div className="flex flex-col">
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="text-lg sm:text-xl text-white font-medium-450 tracking-tight"
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${card.description}-${id}`}
                  className="text-zinc-400 text-xs sm:text-sm font-normal mt-0.5"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>

            <motion.button
              layoutId={`button-${card.title}-${id}`}
              onClick={(e) => {
                e.stopPropagation();
                setActive(card);
              }}
              className="px-5 py-2 text-xs sm:text-sm rounded-full font-medium-450 bg-white text-black hover:bg-zinc-200 transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              {card.ctaText}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
