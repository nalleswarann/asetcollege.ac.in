import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ScrollHeading, ScrollParagraph, ScrollEyebrow, LUXURY_EASE } from './ScrollTypography';

interface ValueItem {
  title: string;
  description: string;
}

const VALUES_DATA: ValueItem[] = [
  {
    title: 'EXPERTISE',
    description:
      'We focus on developing subject-specific knowledge through structured academic programmes, qualified teaching support and relevant practical activities. Students are encouraged to understand their chosen disciplines, strengthen their abilities and apply their learning to real-world situations.',
  },
  {
    title: 'CONFIDENCE',
    description:
      'We provide learning opportunities that encourage students to communicate ideas, participate in practical activities and approach new challenges with confidence. Our approach supports independent thinking, decision-making and continuous personal development.',
  },
  {
    title: 'ATTITUDE',
    description:
      'We encourage a positive approach to learning, teamwork and problem-solving. Through academic participation and relevant industry exposure, students can develop adaptability, discipline and an understanding of professional expectations.',
  },
  {
    title: 'INTEGRITY',
    description:
      'We value academic honesty, mutual respect and responsible conduct. By promoting ethical decision-making and accountability, we encourage students to carry these principles into their education, workplace interactions and future professional responsibilities.',
  },
];

/* -------------------------------------------------------------
 * 5x5 Dot Matrix Grid (Faithfully matching reference design)
 * Dynamically illuminates with a rhythmic wave in warm gradient
 * ----------------------------------------------------------- */
const DotMatrix: React.FC<{ isHovered: boolean }> = ({ isHovered }) => {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-5 gap-1.5 p-1 select-none pointer-events-none"
    >
      {Array.from({ length: 25 }).map((_, i) => {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const waveDelay = (row + col) * 0.025;
        return (
          <motion.div
            key={i}
            animate={{
              opacity: isHovered ? (i % 2 === 0 ? 1 : 0.78) : 0.28,
              scale: isHovered ? (i % 2 === 0 ? 1.35 : 1.1) : 1,
              backgroundColor: isHovered
                ? i % 3 === 0
                  ? '#ea580c'
                  : i % 3 === 1
                  ? '#f97316'
                  : '#e1144b'
                : '#d6d3d1',
            }}
            transition={{
              duration: 0.28,
              delay: isHovered ? waveDelay : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-1.5 h-1.5 rounded-full"
          />
        );
      })}
    </div>
  );
};

export const WhatWeStandForSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="values"
      className="relative w-full overflow-hidden bg-[#faf8f5] text-stone-900 font-serif font-semibold site-section border-t border-b border-stone-200/90 select-none"
    >
      {/* Anchor for About & Institutional Heritage */}
      <div id="about" className="absolute -top-24 pointer-events-none" />
      {/* ========================================================= */}
      {/* ATMOSPHERIC BACKGROUND: Warm Orange to Crimson Rose Glow   */}
      {/* ========================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-orange-500/10 via-rose-500/8 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 w-[450px] h-[450px] rounded-full bg-orange-500/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 w-[480px] h-[480px] rounded-full bg-rose-500/8 blur-3xl"
      />

      {/* Subtle organic light curves */}
      <svg
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        viewBox="0 0 1440 1200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M-50 100 C 400 300, 800 150, 1500 250 C 1300 650, 900 850, 1450 1150 C 950 1050, 600 1180, 200 1100 C 450 750, 100 500, -50 100 Z"
          fill="url(#valuesWaveGrad)"
        />
        <defs>
          <radialGradient id="valuesWaveGrad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#e1144b" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#faf8f5" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <div className="relative z-10 site-container--prose">
        {/* ========================================================= */}
        {/* CURATORIAL HEADER (Standardized Across All Website Sections) */}
        {/* ========================================================= */}
        <div className="section-header">
          <div className="space-y-3 max-w-2xl">
            {/* Standard Eyebrow */}
            <ScrollEyebrow delay={0.04} className="flex items-center">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                OUR VALUES &amp; EDUCATIONAL COMMITMENT
              </span>
            </ScrollEyebrow>

            {/* Standard Section Heading with Smooth Entrance */}
            <ScrollHeading
              delay={0.12}
              className="type-h2 text-stone-900"
            >
              What <span className="text-gradient-title font-medium">Defines ASET</span>
            </ScrollHeading>
          </div>

          {/* Standard Subtitle Paragraph with Smooth Fade-Glide */}
          <ScrollParagraph
            delay={0.22}
            className="text-sm sm:text-base text-stone-600 max-w-md lg:max-w-lg leading-relaxed font-sans self-start md:self-end"
          >
            ASET Group of Institutions believes in education that extends beyond academic knowledge. Through structured learning, practical experiences and professional development across our Chennai and Coimbatore campuses, we encourage students to build the knowledge, capabilities and values needed for their chosen careers.
          </ScrollParagraph>
        </div>

        {/* ========================================================= */}
        {/* 4 CORE VALUE ROWS: EXPERTISE, CONFIDENCE, ATTITUDE, ...   */}
        {/* Strict symmetrical column alignment for desktop/tablet    */}
        {/* Clean, comfortable touch-friendly card format for mobile   */}
        {/* ========================================================= */}
        <div className="border-b border-stone-200/90 divide-y divide-stone-200/90">
          {VALUES_DATA.map((val, idx) => {
            const isHovered = hoveredIndex === idx;

            return (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: 0.08 + idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                style={{
                  willChange: 'transform, opacity',
                  transform: 'translate3d(0, 0, 0)',
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setHoveredIndex(isHovered ? null : idx)}
                className="group relative transition-all duration-300 cursor-pointer overflow-hidden px-2 sm:px-4"
              >
                {/* Subtle Ambient Hover Glow in Warm Website Tint */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-r from-orange-500/8 via-rose-500/4 to-transparent pointer-events-none transition-opacity duration-300 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Left Active Accent Pill Indicator in Signature Gradient */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    scaleY: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-orange-500 via-rose-500 to-red-600 origin-center"
                />

                {/* ----------------------------------------------------- */}
                {/* DESKTOP & TABLET LAYOUT: Strict 12-Column Symmetrical */}
                {/* ----------------------------------------------------- */}
                <div className="hidden md:grid md:grid-cols-12 items-center gap-6 lg:gap-8 py-8 lg:py-10 relative z-10">
                  {/* Column 1: Value Title (5 cols) */}
                  <div className="col-span-5 flex items-center">
                    <h3
                      className={`type-h3 font-medium uppercase transition-all duration-300 ${
                        isHovered
                          ? 'text-gradient-accent translate-x-1.5'
                          : 'text-stone-900'
                      }`}
                    >
                      {val.title}
                    </h3>
                  </div>

                  {/* Column 2: Exact Column-Aligned Narrative Description (6 cols) */}
                  <p
                    className={`col-span-6 text-xs sm:text-sm lg:text-[15px] leading-relaxed transition-colors duration-300 font-sans ${
                      isHovered ? 'text-stone-900' : 'text-stone-600'
                    }`}
                  >
                    {val.description}
                  </p>

                  {/* Column 3: 5x5 Dot Matrix Grid (1 col, flush right) */}
                  <div className="col-span-1 flex items-center justify-end">
                    <DotMatrix isHovered={isHovered} />
                  </div>
                </div>

                {/* ----------------------------------------------------- */}
                {/* MOBILE LAYOUT: Clean stacked card with indented text  */}
                {/* ----------------------------------------------------- */}
                <div className="block md:hidden py-6 relative z-10">
                  {/* Top Line: Title (left) & DotMatrix (right) */}
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`type-h3 font-medium uppercase transition-all duration-300 ${
                        isHovered
                          ? 'text-gradient-accent translate-x-1'
                          : 'text-stone-900'
                      }`}
                    >
                      {val.title}
                    </h3>

                    <div className="shrink-0">
                      <DotMatrix isHovered={isHovered} />
                    </div>
                  </div>

                  {/* Description: Clean left-aligned narrative */}
                  <p
                    className={`mt-2.5 text-xs sm:text-sm leading-relaxed font-sans transition-colors duration-300 ${
                      isHovered ? 'text-stone-900' : 'text-stone-600'
                    }`}
                  >
                    {val.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
