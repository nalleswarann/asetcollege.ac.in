import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import asetAeroplane from '../assets/images/aset-aeroplane.png';
import asetAviationStudents from '../assets/images/aset-aviation-students.png';
import skyVideo from '../assets/videos/sky-video-banner.mp4';

interface AsetHeroBannerProps {
  onOpenVirtualTour?: () => void;
  onExploreDepartments?: () => void;
  onOpenAdmissions?: () => void;
}

export const AsetHeroBanner: React.FC<AsetHeroBannerProps> = ({
  onExploreDepartments,
  onOpenAdmissions,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const heroSlides = [
    {
      headline: 'Leading Tamil Nadu’s Aviation Institution with Its Own Flying Training Organisation (FTO)',
      description: 'Aviation education, DGCA ground training and practical pilot training to help you take your next step towards an aviation career.',
    },
    {
      headline: 'Aviation Education with a DGCA-Approved Pilot Training Organisation in Tamil Nadu',
      description: 'Take your first step towards a pilot career with aviation education, DGCA exam preparation and flight training pathways at ASET College.',
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1023px)');
    const updateViewport = () => setIsCompactViewport(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  // Guarantee seamless video playback across mobile & desktop browsers
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Fallback for strict browser autoplay policies
      });
    }
  }, []);

  // Track scroll progress through this hero section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Spring-smoothed scroll progress for immediate, buttery-smooth and fast response
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.5,
  });

  // Scroll Parallax for the screen-wide monumental ASET typography:
  // Starts grounded at the bottom behind the students, spans edge-to-edge with increased height,
  // and dynamically glides upwards beyond the top edge as the user scrolls
  const asettitleY = useTransform(smoothProgress, [0, 0.65, 1], ['0%', '-140%', '-250%']);
  const asettitleScale = useTransform(smoothProgress, [0, 0.6, 1], [1, 1.05, 1.12]);
  const asettitleOpacity = useTransform(smoothProgress, [0, 0.7, 0.95], [1, 0.9, 0]);

  // Subtle slower grounded parallax movement on the student subjects
  const studentsY = useTransform(smoothProgress, [0, 1], ['0%', '8%']);
  const studentsScale = useTransform(smoothProgress, [0, 1], [1, 1.05]);

  // Fast Scroll Parallax for the Aeroplane (Flying from Back to Front):
  // Starts in the deep distant background above 'A' (scale 0.58),
  // swoops rapidly forward towards the viewer (scaling up 2.7x),
  // crosses through 'S' and 'E' behind the students, and reaches 'T' on the right
  const planeX = useTransform(
    smoothProgress,
    [0, 0.16, 0.33, 0.48],
    isCompactViewport
      ? ['22vw', '31vw', '48vw', '66vw']
      : ['16vw', '40vw', '66vw', '90vw']
  );
  const planeY = useTransform(
    smoothProgress,
    [0, 0.16, 0.33, 0.48],
    isCompactViewport
      ? ['12vh', '12vh', '9vh', '5vh']
      : ['29vh', '35vh', '24vh', '14vh']
  );
  const planeRotate = useTransform(
    smoothProgress,
    [0, 0.16, 0.33, 0.48],
    isCompactViewport ? [2, 6, 2, -3] : [3, 8, 2, -4]
  );
  // Back to front scale expansion: starts visible in the background (0.58) and flies forward (1.52)
  const planeScale = useTransform(
    smoothProgress,
    [0, 0.16, 0.33, 0.48],
    isCompactViewport ? [0.7, 0.82, 0.95, 1.05] : [0.58, 0.92, 1.28, 1.52]
  );
  // Fast flight opacity: solid during flight, then seamlessly dissolves into the sky past 'T'
  const planeOpacity = useTransform(
    smoothProgress,
    [0, 0.04, 0.44, 0.58],
    [0.9, 1, 1, 0]
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative z-10 w-full h-[135vh] sm:h-[155vh] lg:h-[175vh] bg-black"
    >
      {/* Sticky 100vh Hero Viewport Stage */}
      <div className="sticky top-0 min-h-[100dvh] lg:h-screen w-full overflow-hidden flex flex-col justify-between bg-black">
        <h1 className="sr-only">ASET Group of Institutions</h1>
        {/* Layer 0: High-Definition Sky Video Background (Pure video background with zero dark blue tint) */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/videos/sky-banner-poster.jpg"
            className="w-full h-full object-cover object-center pointer-events-none select-none"
          >
            <source src={skyVideo} type="video/mp4" />
          </video>
        </div>

        {/* Mobile & Tablet Aviation Gradient Overlay (below lg): Navy Blue -> Sky Blue */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute inset-0 z-[12] pointer-events-none bg-gradient-to-b from-stone-950/80 via-stone-900/55 to-stone-950/75"
        />

        {/* Mobile & Tablet Flex Layout (below lg): fluid clamp() type/spacing/image — desktop unchanged */}
        <div className="lg:hidden aset-mobile-hero">
          {/* Top Content Block */}
          <div className="aset-mobile-hero__content">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="aset-mobile-hero__tag drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                YOUR DREAMS. YOUR DESTINATION.
              </p>
            </motion.div>

            {/* Headline & Description */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div aria-live="polite">
                <h2 className="aset-mobile-hero__title drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
                  {heroSlides[heroSlide].headline}
                </h2>
                <p className="aset-mobile-hero__body drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                  {heroSlides[heroSlide].description}
                </p>
              </div>
            </motion.div>

            {/* Supporting Highlights */}
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="aset-mobile-hero__bullets"
            >
              {[
                'Own Flying Training Organisation',
                'DGCA Ground Training',
                'Practical Pilot Training',
              ].map((item) => (
                <li
                  key={item}
                  className="aset-mobile-hero__bullet drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                >
                  <span className="aset-mobile-hero__bullet-dot" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="aset-mobile-hero__ctas"
            >
              <button
                type="button"
                onClick={() => onExploreDepartments?.()}
                className="aset-mobile-hero__cta bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#e1144b] text-white shadow-lg shadow-orange-950/30 hover:opacity-95 active:scale-95 transition-all"
              >
                Explore Courses
              </button>
              <button
                type="button"
                onClick={() => onOpenAdmissions?.()}
                className="aset-mobile-hero__cta bg-white/15 backdrop-blur-md border border-white/40 text-white shadow-lg hover:bg-white/25 active:scale-95 transition-all"
              >
                Enquire Now
              </button>
            </motion.div>
          </div>

          {/* Bottom-Right Student Cutout — scales with vw/dvh, never overlaps CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="aset-mobile-hero__students"
          >
            <img
              src={asetAviationStudents}
              alt="ASET College Aviation Students"
              className="aset-mobile-hero__students-img drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
            />
          </motion.div>
        </div>

        {/* Layer 1: Responsive "ASET" typography behind the students */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 flex items-end justify-center pointer-events-none select-none z-10 w-full px-0 pb-0"
        >
          <motion.div
            style={{
              y: asettitleY,
              scale: asettitleScale,
              opacity: asettitleOpacity,
            }}
            className="w-full max-w-none text-center will-change-transform flex justify-center items-end"
          >
            {/* Desktop View (lg and above): Full-bleed edge-to-edge cinematic stretch */}
            <svg
              viewBox="0 0 2000 650"
              className="hidden lg:block w-full lg:h-[84vh] xl:h-[90vh] select-none overflow-visible"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="asetWideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#E2F0FD" stopOpacity="0.88" />
                </linearGradient>

                <filter id="asetWideShadow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#000000" floodOpacity="0.45" />
                  <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000000" floodOpacity="0.3" />
                </filter>
              </defs>

              <text
                x="50%"
                y="86%"
                textAnchor="middle"
                fontWeight="400"
                fontStyle="normal"
                fontSize="680"
                fill="url(#asetWideGrad)"
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth="2.5"
                filter="url(#asetWideShadow)"
                style={{
                  fontFamily: "'Nasalization Rg', 'Nasalization', sans-serif",
                  fontWeight: 400,
                  fontStyle: 'normal',
                  letterSpacing: '0.02em',
                }}
              >
                ASET
              </text>
            </svg>
          </motion.div>
        </div>

        {/* Layer 1.5: Responsive commercial aeroplane flight animation */}
        <motion.div
          style={{
            left: planeX,
            top: planeY,
            rotate: planeRotate,
            scale: planeScale,
            opacity: planeOpacity,
          }}
          aria-hidden="true"
          className="absolute z-[15] pointer-events-none select-none will-change-transform -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex items-center">
            {/* Aerodynamic Jet Engine Contrails (Left & Right Engines) */}
            <div
              aria-hidden="true"
              className="absolute right-[80%] top-[56%] w-40 sm:w-52 md:w-68 lg:w-80 h-3 bg-gradient-to-l from-white/50 via-sky-200/35 to-transparent rounded-full blur-[2px] pointer-events-none -translate-y-1/2"
            />
            <div
              aria-hidden="true"
              className="absolute right-[78%] top-[68%] w-36 sm:w-44 md:w-56 lg:w-68 h-2.5 bg-gradient-to-l from-white/40 via-sky-200/25 to-transparent rounded-full blur-[2px] pointer-events-none -translate-y-1/2"
            />

            {/* Aeroplane Cutout Image */}
            <img
              src={asetAeroplane}
              alt="ASET Aviation Commercial Aeroplane"
              className="w-[78vw] max-w-[330px] xs:max-w-[350px] sm:w-[260px] sm:max-w-none md:w-[330px] lg:w-[400px] xl:w-[450px] h-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.45)]"
            />
          </div>
        </motion.div>

        {/* Layer 2: Cropped Transparent Student Cutout (Desktop Only - Positioned Heroically in Front of Aeroplane & ASET) */}
        <motion.div
          style={{
            y: studentsY,
            scale: studentsScale,
          }}
          aria-hidden="true"
          className="hidden lg:flex absolute inset-x-0 bottom-0 z-[30] justify-center items-end pointer-events-none select-none will-change-transform px-2 sm:px-4"
        >
          <div className="relative w-full max-w-[540px] sm:max-w-[680px] md:max-w-[780px] lg:max-w-[900px] xl:max-w-[980px] flex justify-center">
            <img
              src={asetAviationStudents}
              alt="ASET College Aviation Students"
              className="w-full h-auto max-h-[70vh] xs:max-h-[74vh] sm:max-h-[76vh] md:max-h-[80vh] lg:max-h-[85vh] xl:max-h-[88vh] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
