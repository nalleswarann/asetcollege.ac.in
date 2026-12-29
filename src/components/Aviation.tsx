import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Play,
  X,
  Volume2,
  VolumeX,
  BadgeCheck,
  Building2,
  Users,
  Clock,
  Plus,
  Minus,
  Check,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  FileCheck2,
  Sparkles,
  GraduationCap,
  Globe,
  Plane,
  Award,
  MessageCircle,
} from 'lucide-react';

// Brand Assets & Video
import aviationBgVideo from '../assets/videos/sky-video-banner.mp4';
import sectorAviationFlight from '../assets/images/sector-aviation-flight.jpg';
import asetAviationStudents from '../assets/images/aviation-student.webp';
import hangarImg from '../assets/images/aset-life/home-adm-hangar.webp';
import careeroutcomeImg from '../assets/images/aviation-career-focus.png';
import dgcaCplImg from '../assets/images/aviation-dgca-cpl.webp';
import asetadvantageImg from '../assets/images/aviation-advantage.jpg';
import airportModelImg from '../assets/images/aset-life/home-adm-airport-model.webp';
import pilotsImg from '../assets/images/aset-life/home-adm-pilots.webp';
import graduationImg from '../assets/images/aset-life/home-adm-graduation.webp';
import groomingImg from '../assets/images/aset-life/home-adm-grooming.webp';
import redAeroplane from '../assets/images/red-aeroplane.png';
import campusVideo from '../assets/videos/sky-video-banner.mp4';
import laporatoryImg from '../assets/images/aviation-laboratory.webp';
import operationImg from '../assets/images/airport-operations.webp';
import exposureImg from '../assets/images/airport-exposure.webp';
import placementImg from '../assets/images/aset-life/home-adm-grooming.webp';
import internationalImg from '../assets/images/industry-and-academic-partnerships.webp';

// Student Success Stories Avatars (Aviation Alumni)
import homeStory3 from '../assets/images/home-story-3.jpg';
import homeStory4 from '../assets/images/home-story-4.jpg';
import avAlumniAravind from '../assets/images/av-alumni-aravind.webp';
import avAlumniBrindha from '../assets/images/av-alumni-brindha.webp';
import avAlumniDeva from '../assets/images/av-alumni-deva.webp';
import avAlumniSyed from '../assets/images/av-alumni-syed.webp';

// Airline & Academic Partner Logos
import logoSpicejet from '../assets/images/placement-partners/home-co-spicejet.webp';
import logoAkasa from '../assets/images/placement-partners/home-co-akasa.webp';
import logoAiSats from '../assets/images/placement-partners/home-co-ai-sats.webp';
import logoAiExpress from '../assets/images/placement-partners/home-co-ai-express.webp';
import aaiLogo from '../assets/images/partners/aai_clean.png';
import aasscLogo from '../assets/images/partners/aassc.png';
import tharLogo from '../assets/images/partners/tharaviation.png';
import intiLogo from '../assets/images/partners/inti_clean.png';
import shinawatraLogo from '../assets/images/partners/shinawatra.png';

// Import Aviation CSS Stylesheet
import './Aviation.css';

// Import Home Page Typography Components
import {
  ScrollHeading,
  ScrollParagraph,
  ScrollEyebrow,
  ScrollAction,
} from './ScrollTypography';

interface AviationProps {
  onOpenAdmissions?: () => void;
}

const BOOM = {
  stiffness: 620,
  damping: 15,
  stagger: 0.034,
};

function BoomText({
  text,
  className,
  startDelay = 0,
  reduce,
  accent = false,
}: {
  text: string;
  className?: string;
  startDelay?: number;
  reduce: boolean;
  accent?: boolean;
}) {
  const words = text.split(' ');
  let cursor = 0;

  return (
    <span className={className}>
      {words.map((word, wi) => {
        const letters = Array.from(word);
        const wordStart = cursor;
        cursor += letters.length + 1;
        return (
          <span
            key={`${word}-${wi}`}
            className={wi < words.length - 1 ? 'inline-block mr-[0.28em]' : 'inline-block'}
          >
            {letters.map((ch, li) => {
              const delay = startDelay + (wordStart + li) * BOOM.stagger;
              return (
                <motion.span
                  key={`${ch}-${li}`}
                  className={accent ? 'text-gradient-title inline-block' : 'inline-block'}
                  initial={reduce ? false : { opacity: 0, scale: 0.12, y: '0.65em' }}
                  animate={
                    reduce
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 1, scale: [0.12, 1.22, 1], y: 0 }
                  }
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          opacity: { duration: 0.16, delay },
                          y: { type: 'spring', stiffness: BOOM.stiffness, damping: BOOM.damping, delay },
                          scale: {
                            duration: 0.46,
                            delay,
                            times: [0, 0.52, 1],
                            ease: [0.16, 1, 0.3, 1],
                          },
                        }
                  }
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

interface LearningCardData {
  id: string;
  num: string;
  prefix: string;
  highlight: string;
  fullTitle: string;
  desc: string;
  tag: string;
  highlights: string[];
  img: string;
  imgPos: string;
  partners?: { name: string; logo: string | null }[];
}

function LearningStageCard({
  item,
  index,
  progress,
  reduce,
}: {
  item: LearningCardData;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const slideRanges: [number, number][] = [
    [0, 0],
    [0.10, 0.22],
    [0.34, 0.46],
    [0.58, 0.70],
    [0.82, 0.92],
  ];
  const [start, end] = slideRanges[index] || [0, 0];
  const y = useTransform(progress, [start, end], index === 0 ? ['0%', '0%'] : ['100%', '0%']);

  return (
    <motion.div
      style={{
        y: reduce || index === 0 ? '0%' : y,
        zIndex: 10 + index,
      }}
      className={`absolute inset-0 bg-white p-4 sm:p-6 lg:p-5 xl:p-6 text-stone-950 flex flex-col lg:items-stretch overflow-y-auto lg:overflow-hidden will-change-transform ${
        index > 0 ? 'border-t border-stone-300/90 rounded-t-[1.75rem] sm:rounded-t-[2.25rem]' : ''
      }`}
    >
      <div className="relative z-10 w-full h-full flex flex-col lg:grid lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {/* LEFT SIDE: Content & Pills */}
        <div className="lg:col-span-5 shrink-0 lg:py-2 lg:pl-4 xl:pl-6 lg:flex lg:flex-col lg:justify-center space-y-2.5 sm:space-y-3 lg:space-y-3.5 xl:space-y-4 order-2 lg:order-1">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
              {item.tag}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl md:text-[1.75rem] lg:text-[2.1rem] xl:text-[2.45rem] font-serif font-semibold tracking-tight text-stone-950 leading-[1.14]">
            {item.prefix}{' '}
            <span className="text-gradient-title font-medium">{item.highlight}</span>
          </h3>

          <p className="text-xs sm:text-sm lg:text-[15.5px] text-stone-800 leading-relaxed font-sans max-w-xl sm:max-w-none lg:max-w-xl">
            {item.desc}
          </p>

          {item.partners ? (
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
              {item.partners.map((partner) => (
                <div
                  key={partner.name}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-stone-200/90 text-[10px] sm:text-xs font-sans font-semibold text-stone-900 shadow-2xs"
                >
                  {partner.logo && (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="h-3.5 sm:h-4 w-auto max-w-[40px] object-contain shrink-0"
                    />
                  )}
                  <span>{partner.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
              {item.highlights.map((hl) => (
                <span
                  key={hl}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-stone-200/90 text-[10px] sm:text-xs font-sans font-semibold text-stone-900"
                >
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#dc2626] shrink-0" />
                  <span>{hl}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: Framed Image */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex-1 min-h-[210px] sm:min-h-[260px] lg:h-full flex flex-col">
          <div className="relative w-full h-full flex-1 rounded-2xl sm:rounded-3xl overflow-hidden bg-stone-100 border border-stone-200/90 group">
            <img
              src={item.img}
              alt={item.fullTitle}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              style={{ objectPosition: item.imgPos }}
              className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
            />

            <div className="absolute top-3 right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#dc2626] border border-red-400/50 shadow-md flex items-center justify-center text-[10px] sm:text-[11px] font-mono font-bold text-white">
              {item.num}
            </div>

            <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
              <span className="text-xs sm:text-sm font-serif font-semibold text-white/95 drop-shadow-sm truncate">
                {item.fullTitle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Section 3: Aviation Courses Offered (Exact Courses, Durations & Eligibility from Spec)
interface CourseItem {
  id: string;
  categoryLabel: string;
  name: string;
  duration: string;
  eligibility: string;
}

const COURSES_DATA: CourseItem[] = [
  {
    id: 'bsc-aviation',
    categoryLabel: 'Undergraduate Degree',
    name: 'B.Sc. Aviation Training',
    duration: '3 years',
    eligibility: 'PCM in HSC',
  },
  {
    id: 'pilot-training',
    categoryLabel: 'Commercial Pilot Pathway',
    name: 'Pilot Training',
    duration: '3 years + CPL',
    eligibility: 'PCM in HSC',
  },
  {
    id: 'dgca-rtr',
    categoryLabel: 'DGCA & RTR Preparation',
    name: 'DGCA Ground Classes, RTR Exam and DGCA Exam Preparation',
    duration: '6 months',
    eligibility: 'PCM in HSC',
  },
  {
    id: 'bba-aviation',
    categoryLabel: 'Undergraduate Management',
    name: 'BBA Airline & Airport Management',
    duration: '3 years',
    eligibility: 'HSC',
  },
  {
    id: 'mba-aviation',
    categoryLabel: 'Postgraduate Management',
    name: 'MBA Airline & Airport Management',
    duration: '2 years',
    eligibility: 'Any degree',
  },
];

// Section 4: Flagship Programme: Zero to Cockpit Data
const DGCA_CPL_MODULES = [
  'Air Navigation',
  'Aviation Meteorology',
  'Aircraft Systems & Powerplant',
  'Aircraft Technical General & Specific',
  'Air Regulations (DGCA)',
  'Flight Planning & Performance',
  'Human Performance & Limitations',
  'Radio Telephony (RTR-A)',
  'Intensive DGCA CPL Exam Preparation',
];

interface FlagshipCardItem {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  desc: string;
  img: string;
  imgAlt: string;
  tags: string[];
}

const FLAGSHIP_CARDS: FlagshipCardItem[] = [
  {
    id: 'core-focus',
    num: '01',
    eyebrow: 'Core Focus',
    title: 'Core focus',
    desc: 'Integrated B.Sc. degree + complete DGCA CPL ground classes + flight training.',
    img: pilotsImg,
    imgAlt: 'Commercial pilot cadets preparing in flight cockpit',
    tags: ['B.Sc. Aviation Degree', 'DGCA CPL Ground Classes', 'Flight Training Pathway'],
  },
  {
    id: 'career-outcome',
    num: '02',
    eyebrow: 'Career Outcome',
    title: 'Career outcome',
    desc: 'Commercial Pilot License (CPL) holder; the page describes graduates as eligible for Junior First Officer roles.',
    img: careeroutcomeImg,
    imgAlt: 'ASET aviation cadets in commercial aviation training',
    tags: ['Commercial Pilot License (CPL)', 'Junior First Officer Eligible', 'Airline Operations Ready'],
  },
  {
    id: 'ground-syllabus',
    num: '03',
    eyebrow: 'Ground Training Syllabus',
    title: 'DGCA CPL Subjects & Training Modules',
    desc: 'Comprehensive ground training syllabus covering every DGCA CPL examination module, performance calculation and radio telephony.',
    img: dgcaCplImg,
    imgAlt: 'Aviation ground classes and navigation briefing',
    tags: DGCA_CPL_MODULES,
  },
  {
    id: 'aset-advantage',
    num: '04',
    eyebrow: 'Mentorship & Flight Support',
    title: 'The ASET Advantage',
    desc: 'Zero to Cockpit guidance with DGCA-approved flying school selection, documentation, medicals, active CPL holder mentoring and lifelong type-rating support.',
    img: asetadvantageImg,
    imgAlt: 'ASET aircraft hangar mentorship and practical exposure',
    tags: [
      'Guidance for DGCA Flying Schools & Medicals',
      'Mentoring by Active CPL Holders',
      'Type-Rating Selection (A320 / B737) & Simulator Prep',
      'Free Pre-200hr In-Flight Training Experience',
      'Dedicated RTR(A) & DGCA Coaching',
    ],
  },
];

const PILOT_CAREER_PATHWAY = [
  {
    step: 'Step 1',
    role: 'Trainee Pilot / Co-Pilot',
    figure: '₹1.5–3 LPA stipend during training',
  },
  {
    step: 'Step 2',
    role: 'Junior First Officer',
    figure: '₹8–15 LPA+ after CPL + type rating',
  },
  {
    step: 'Step 3',
    role: 'Senior First Officer → Captain',
    figure: '₹25–75 LPA+; International Captain ₹1 Cr+ p.a.',
  },
];

// Section 7: Aviation Alumni Testimonials
interface Testimonial {
  id: string;
  brand: string;
  brandLogo: string;
  quote: string;
  authorName: string;
  authorRole: string;
  department: string;
  image: string;
  videoUrl: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sushmitha',
    brand: 'SpiceJet Limited',
    brandLogo: logoSpicejet,
    quote:
      'ASET provided me with practical knowledge and valuable guidance that prepared me well for the professional world.',
    authorName: 'Sushmitha',
    authorRole: 'Airport Passenger & Operations · SpiceJet Limited',
    department: 'Aviation Management',
    image: homeStory3,
    videoUrl: campusVideo,
  },
  {
    id: 'prasath',
    brand: 'Akasa Air',
    brandLogo: logoAkasa,
    quote:
      'My journey at ASET has been truly rewarding. The faculty and learning environment helped me grow with confidence.',
    authorName: 'B. Prasath',
    authorRole: 'Commercial Airline Services · Akasa Air',
    department: 'Aviation Management',
    image: homeStory4,
    videoUrl: campusVideo,
  },
  {
    id: 'aravind',
    brand: 'Air India SATS',
    brandLogo: logoAiSats,
    quote:
      'My journey in aviation began with the strong foundation I received from my professional degree.',
    authorName: 'Kasukurthi Aravind',
    authorRole: 'Airport Ground Operations · Air India SATS',
    department: 'Aviation Management',
    image: avAlumniAravind,
    videoUrl: campusVideo,
  },
  {
    id: 'brindha',
    brand: 'Air India Express',
    brandLogo: logoAiExpress,
    quote:
      'ASET gave me the foundation, and Air India Express gave me the opportunity to grow in aviation.',
    authorName: 'Brindha',
    authorRole: 'Cabin & In-Flight Operations · Air India Express',
    department: 'Aviation Management',
    image: avAlumniBrindha,
    videoUrl: campusVideo,
  },
  {
    id: 'deva',
    brand: 'Air India SATS',
    brandLogo: logoAiSats,
    quote:
      'My educational journey gave me the foundation, and my experience with Air India SATS is helping me grow with confidence in the aviation industry.',
    authorName: 'Deva. P',
    authorRole: 'Aviation Ground Services · Air India SATS',
    department: 'Aviation Management',
    image: avAlumniDeva,
    videoUrl: campusVideo,
  },
  {
    id: 'syed',
    brand: 'Air India SATS',
    brandLogo: logoAiSats,
    quote:
      'My time at academic learning for the aviation industry, and working in cargo security is giving me the opportunity to apply what I learned in a real-world environment.',
    authorName: 'Syed Ali Mustafa',
    authorRole: 'Aviation Cargo Security Specialist · Air India SATS',
    department: 'Aviation Management',
    image: avAlumniSyed,
    videoUrl: campusVideo,
  },
];

// Section 11: 10 Official Aviation FAQs
const FAQ_ITEMS = [
  {
    q: 'Why do students choose ASET Aviation College for aviation studies?',
    a: 'Students choose ASET Aviation College because the college focuses more on practical aviation learning rather than only classroom teaching. ASET provides industry exposure, airport visits, in-flight training, aviation labs, placement support, and skill development programs that help students become confident aviation professionals.',
  },
  {
    q: 'Does ASET Aviation College provide in-flight training for students?',
    a: 'Yes. ASET Aviation College provides in-flight training opportunities for aviation students. Students have experienced training exposure through flights connecting cities like Chennai, Bangalore, Goa, Delhi, and other locations to understand airline operations practically.',
  },
  {
    q: 'Does ASET Aviation College provide real aviation industry exposure?',
    a: 'Yes. ASET Aviation College gives real aviation industry exposure through airport visits, industrial training, airline exposure programs, in-flight experience, and interaction with aviation professionals. Students learn how the aviation industry actually works.',
  },
  {
    q: 'Does ASET Aviation College provide placement support for aviation students?',
    a: 'Yes. ASET Aviation College strongly focuses on placement and career development. The placement team continuously works with aviation industries, airlines, airports, logistics companies, and service sectors to create career opportunities for students.',
  },
  {
    q: 'What practical facilities are available in the aviation department?',
    a: 'ASET Aviation Department has advanced practical learning facilities including working aircraft engine models, miniature airport models, RC aircraft, aviation operation models, simulation equipment, and modern aviation laboratory facilities for hands-on training.',
  },
  {
    q: 'Does ASET Aviation College provide international exposure opportunities?',
    a: 'Yes. ASET Aviation College provides international exposure opportunities through educational tours, industrial visits, and global learning experiences. Students have visited countries like Dubai, Malaysia, and Thailand for exposure programs.',
  },
  {
    q: 'Can students join aviation courses after completing 12th standard?',
    a: 'Yes. Students who have completed Higher Secondary Education can apply for aviation courses at ASET Aviation College.',
  },
  {
    q: 'What kind of jobs can students get after studying aviation at ASET?',
    a: 'Students can build careers in airlines, airport operations, airline ticketing, aviation hospitality and airport management.',
  },
  {
    q: 'Does ASET Aviation College provide interview and placement training?',
    a: 'Yes. Students receive aptitude training, mock interviews, communication training, resume preparation support, and corporate skill development programs before placements.',
  },
  {
    q: 'Does ASET Aviation College help students improve communication and personality skills?',
    a: 'Yes. Along with aviation subjects, ASET also provides communication skills training, personality development sessions, interview preparation, grooming training, and soft skill development programs to improve student confidence.',
  },
];

export const Aviation: React.FC<AviationProps> = ({ onOpenAdmissions }) => {
  const reduce = useReducedMotion() ?? false;
  const lineOne = 'Aviation Courses in';
  const lineTwo = 'Chennai and Coimbatore';

  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.play().catch(() => {});
    }
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isDesktopContact, setIsDesktopContact] = useState(true);

  // Section 4: Flagship Split Hover-Accordion State
  const [activeFlagshipIdx, setActiveFlagshipIdx] = useState<number | null>(0);

  // Section 4B: Career Pathway Point-to-Point Cross Aeroplane Track Refs & State
  const careerTrackRef = useRef<HTMLDivElement | null>(null);
  const careerStep1Ref = useRef<HTMLDivElement | null>(null);
  const careerStep2Ref = useRef<HTMLDivElement | null>(null);
  const careerStep3Ref = useRef<HTMLDivElement | null>(null);
  const careerStep3CaptionRef = useRef<HTMLParagraphElement | null>(null);
  const careerPathRef = useRef<SVGPathElement | null>(null);

  const [careerPathD, setCareerPathD] = useState('');
  const [careerWaypoints, setCareerWaypoints] = useState<
    { x: number; y: number; threshold: number; isStop?: boolean }[]
  >([]);
  const [careerStepThresholds, setCareerStepThresholds] = useState<[number, number, number]>([
    0, 0.36, 0.72,
  ]);
  const [careerPathLen, setCareerPathLen] = useState(0);
  const [careerPathProgress, setCareerPathProgress] = useState(0);
  const [activeCareerStep, setActiveCareerStep] = useState(0);
  const [careerPlaneState, setCareerPlaneState] = useState<{
    x: number;
    y: number;
    angle: number;
    visible: boolean;
  }>({
    x: 0,
    y: 0,
    angle: 0,
    visible: false,
  });

  const calcCareerAngle = (pathEl: SVGPathElement, dist: number, totalLen: number) => {
    const delta = 3;
    const pBefore = pathEl.getPointAtLength(Math.max(0, dist - delta));
    const pAfter = pathEl.getPointAtLength(Math.min(totalLen, dist + delta));
    const dx = pAfter.x - pBefore.x;
    const dy = pAfter.y - pBefore.y;
    if (dx === 0 && dy === 0) return 0;
    return Math.atan2(dy, dx) * (180 / Math.PI) - 90;
  };

  const updateCareerTrackCurve = () => {
    if (
      !careerTrackRef.current ||
      !careerStep1Ref.current ||
      !careerStep2Ref.current ||
      !careerStep3Ref.current
    ) {
      return;
    }

    const containerRect = careerTrackRef.current.getBoundingClientRect();
    const r1 = careerStep1Ref.current.getBoundingClientRect();
    const r2 = careerStep2Ref.current.getBoundingClientRect();
    const r3 = careerStep3Ref.current.getBoundingClientRect();

    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      const gutterX = Math.max(4, r1.left - containerRect.left - 18);
      const p1 = { x: gutterX, y: r1.top - containerRect.top + 8 };
      const p2 = { x: gutterX, y: r2.top - containerRect.top + 8 };
      const p3 = { x: gutterX, y: r3.bottom - containerRect.top - 4 };
      setCareerStepThresholds([0, 0.45, 0.85]);
      setCareerWaypoints([
        { ...p1, threshold: 0 },
        { ...p2, threshold: 0.45 },
        { ...p3, threshold: 0.96, isStop: true },
      ]);
      setCareerPathD(`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y}`);
    } else {
      const r3Cap = careerStep3CaptionRef.current?.getBoundingClientRect();

      const x1 = r1.left - containerRect.left;
      const y1 = r1.bottom - containerRect.top + 26;

      const xEnd = r3Cap
        ? r3Cap.right - containerRect.left
        : r3.right - containerRect.left - 24;
      const yEnd = r3.bottom - containerRect.top + 26;

      const dxTotal = Math.max(1, xEnd - x1);
      const x2 = r2.left - containerRect.left;
      const t2 = Math.max(0, Math.min(1, (x2 - x1) / dxTotal));
      const y2 = y1 + (yEnd - y1) * t2;

      const x3 = r3.left - containerRect.left;
      const t3 = Math.max(0, Math.min(1, (x3 - x1) / dxTotal));
      const y3 = y1 + (yEnd - y1) * t3;

      setCareerStepThresholds([0, t2, t3]);
      setCareerWaypoints([
        { x: x1, y: y1, threshold: 0 },
        { x: x2, y: y2, threshold: t2 },
        { x: x3, y: y3, threshold: t3 },
        { x: xEnd, y: yEnd, threshold: 0.96, isStop: true },
      ]);
      setCareerPathD(`M ${x1} ${y1} L ${xEnd} ${yEnd}`);
    }
  };

  useEffect(() => {
    const timer = setTimeout(updateCareerTrackCurve, 120);
    const handleResize = () => updateCareerTrackCurve();
    window.addEventListener('resize', handleResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && careerTrackRef.current) {
      observer = new ResizeObserver(() => updateCareerTrackCurve());
      observer.observe(careerTrackRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!careerPathRef.current || !careerPathD) return;
    try {
      const total = careerPathRef.current.getTotalLength();
      setCareerPathLen(total);
      if (total > 0) {
        const dist = careerPathProgress * total;
        const pt = careerPathRef.current.getPointAtLength(dist);
        const angle = calcCareerAngle(careerPathRef.current, dist, total);
        setCareerPlaneState({
          x: pt.x,
          y: pt.y,
          angle,
          visible: true,
        });
      }
    } catch {}
  }, [careerPathD]);

  const { scrollYProgress: careerScrollProgress } = useScroll({
    target: careerTrackRef,
    offset: ['start 85%', 'end 65%'],
  });

  const smoothCareerProgress = useSpring(careerScrollProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothCareerProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setCareerPathProgress(clamped);

    const [, step2Threshold, step3Threshold] = careerStepThresholds;
    if (clamped < step2Threshold) {
      setActiveCareerStep(0);
    } else if (clamped < step3Threshold) {
      setActiveCareerStep(1);
    } else {
      setActiveCareerStep(2);
    }

    if (careerPathRef.current && careerPathLen > 0) {
      const dist = clamped * careerPathLen;
      const pt = careerPathRef.current.getPointAtLength(dist);
      const angle = calcCareerAngle(careerPathRef.current, dist, careerPathLen);
      setCareerPlaneState({
        x: pt.x,
        y: pt.y,
        angle,
        visible: true,
      });
    }
  });

  useEffect(() => {
    const handleResize = () => {
      setIsDesktopContact(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Section 8: Admission Process State & Refs
  const admissionSectionRef = useRef<HTMLDivElement | null>(null);
  const [activeAdmissionStep, setActiveAdmissionStep] = useState(0);

  const { scrollYProgress: admissionScrollProgress } = useScroll({
    target: admissionSectionRef,
    offset: ['start 65%', 'end 75%'],
  });

  const smoothAdmissionProgress = useSpring(admissionScrollProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothAdmissionProgress, 'change', (latest) => {
    if (latest < 0.28) {
      setActiveAdmissionStep(0);
    } else if (latest < 0.58) {
      setActiveAdmissionStep(1);
    } else if (latest < 0.84) {
      setActiveAdmissionStep(2);
    } else if (latest < 0.96) {
      setActiveAdmissionStep(3);
    } else {
      setActiveAdmissionStep(4);
    }
  });

  const planeTop = useTransform(smoothAdmissionProgress, [0, 1], ['0%', '100%']);

  // Section 9: Campus Addresses Fan-Out Animation
  const contactSectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: contactScrollProgress } = useScroll({
    target: contactSectionRef,
    offset: ['start 95%', 'start 55%'],
  });

  const smoothContactProgress = useSpring(contactScrollProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.6,
    restDelta: 0.001,
  });

  const contactChennaiX = useTransform(smoothContactProgress, [0, 1], ['calc(100% + 2rem)', '0%']);
  const contactGeneralX = useTransform(smoothContactProgress, [0, 1], ['calc(-100% - 2rem)', '0%']);
  const contactChennaiY = useTransform(smoothContactProgress, [0, 1], ['calc(100% + 1.5rem)', '0%']);
  const contactGeneralY = useTransform(smoothContactProgress, [0, 1], ['calc(-100% - 1.5rem)', '0%']);
  const contactSideScale = useTransform(smoothContactProgress, [0, 1], [0.94, 1]);
  const contactSideOpacity = useTransform(smoothContactProgress, [0, 0.35, 1], [0.65, 0.9, 1]);

  // Section 5: Practical Learning: Beyond the Classroom (Pinned 01 -> 05 Stage)
  const learningStageRef = useRef<HTMLDivElement | null>(null);
  const [activeLearningIdx, setActiveLearningIdx] = useState(0);

  const practicalLearningItems: LearningCardData[] = [
    {
      id: 'aviation-laboratory',
      num: '01',
      prefix: 'Aviation',
      highlight: 'Laboratory',
      fullTitle: 'Aviation Laboratory',
      desc: 'Working aircraft engine models, RC aircraft and simulation equipment for hands-on training.',
      tag: 'Simulation & Engine Labs',
      highlights: ['Aircraft Engine Models', 'RC Aircraft', 'Simulation Equipment'],
      img: laporatoryImg,
      imgPos: 'center 30%',
    },
    {
      id: 'airport-operations-models',
      num: '02',
      prefix: 'Airport Operations',
      highlight: 'Models',
      fullTitle: 'Airport Operations Models',
      desc: 'Miniature airport models and aviation operation models to demonstrate how airports operate.',
      tag: 'Airside & Terminal Operations',
      highlights: ['Miniature Airport Models', 'Operation Models', 'Hands-On Demonstration'],
      img: operationImg,
      imgPos: 'center 30%',
    },
    {
      id: 'inflight-airport-exposure',
      num: '03',
      prefix: 'In-Flight &',
      highlight: 'Airport Exposure',
      fullTitle: 'In-Flight & Airport Exposure',
      desc: 'In-flight training on routes such as Chennai, Bengaluru, Goa and Delhi, along with regular airport and industrial visits.',
      tag: 'Live Flight Routes & Airport Visits',
      highlights: ['Chennai & Bengaluru', 'Goa & Delhi Routes', 'Airport & Industrial Visits'],
      img: exposureImg,
      imgPos: 'center 25%',
    },
    {
      id: 'international-exposure',
      num: '04',
      prefix: 'International',
      highlight: 'Exposure',
      fullTitle: 'International Exposure',
      desc: 'Programmes at INTI International University and Shinawatra University, and exposure trips to Dubai, Malaysia and Thailand.',
      tag: 'Global University & Country Trips',
      highlights: ['INTI & Shinawatra', 'Dubai, Malaysia & Thailand'],
      img: internationalImg,
      imgPos: 'center 25%',
      partners: [
        { name: 'INTI International University', logo: intiLogo },
        { name: 'Shinawatra University', logo: shinawatraLogo },
        { name: 'Dubai · Malaysia · Thailand', logo: null },
      ],
    },
    {
      id: 'grooming-placement-training',
      num: '05',
      prefix: 'Grooming &',
      highlight: 'Placement Training',
      fullTitle: 'Grooming & Placement Training',
      desc: 'Communication, grooming, aptitude training, mock interviews and resume preparation before placements.',
      tag: 'Interview & Airline Readiness',
      highlights: [
        'Communication & Grooming',
        'Aptitude Training',
        'Mock Interviews & Resume Prep',
      ],
      img: placementImg,
      imgPos: 'center 22%',
    },
  ];

  const { scrollYProgress: learningRawProgress } = useScroll({
    target: learningStageRef,
    offset: ['start start', 'end end'],
  });

  const smoothLearningProgress = useSpring(learningRawProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
    restDelta: 0.001,
  });

  useMotionValueEvent(learningRawProgress, 'change', (p) => {
    if (p < 0.16) setActiveLearningIdx(0);
    else if (p < 0.40) setActiveLearningIdx(1);
    else if (p < 0.64) setActiveLearningIdx(2);
    else if (p < 0.86) setActiveLearningIdx(3);
    else setActiveLearningIdx(4);
  });

  const scrollToLearningCard = (idx: number) => {
    const midpoints = [0.04, 0.28, 0.52, 0.76, 0.96];
    if (!learningStageRef.current) return;
    const rect = learningStageRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const totalScroll = learningStageRef.current.scrollHeight - window.innerHeight;
    const targetY = containerTop + (midpoints[idx] ?? 0) * totalScroll;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // Section 9: 4 Admission Steps
  const admissionProcessSteps = [
    {
      step: 'Step 01',
      milestone: 'Milestone 01',
      title: 'Eligibility check',
      details: 'Submit your 10+2 marksheets.',
      icon: FileCheck2,
    },
    {
      step: 'Step 02',
      milestone: 'Milestone 02',
      title: 'Medical guidance',
      details: 'Pilot aspirants are guided to get the DGCA Class 2 Medical done.',
      icon: ShieldCheck,
    },
    {
      step: 'Step 03',
      milestone: 'Milestone 03',
      title: 'Personal counselling',
      details: 'A one-to-one session with the Aviation Head (CPL Holder).',
      icon: Users,
    },
    {
      step: 'Step 04',
      milestone: 'Milestone 04',
      title: 'Enrollment',
      details: 'Secure your seat. The page mentions limited seats per batch for personalised mentorship.',
      icon: GraduationCap,
    },
  ];

  // Testimonials Carousel State
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isTestimonialMuted, setIsTestimonialMuted] = useState(false);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [testimonialDirection, setTestimonialDirection] = useState(1);
  const testimonialVideoRef = useRef<HTMLVideoElement | null>(null);

  const currentTestimonial = TESTIMONIALS[currentTestimonialIdx];

  const nextTestimonial = () => {
    setTestimonialDirection(1);
    setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialDirection(-1);
    setCurrentTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (isTestimonialPaused || isVideoOpen) return;
    const interval = setInterval(() => {
      setTestimonialDirection(1);
      setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);

    return () => clearInterval(interval);
  }, [isTestimonialPaused, isVideoOpen]);

  const touchTestimonialStartXRef = useRef<number | null>(null);

  const handleTestimonialTouchStart = (e: React.TouchEvent) => {
    touchTestimonialStartXRef.current = e.touches[0].clientX;
  };

  const handleTestimonialTouchEnd = (e: React.TouchEvent) => {
    if (touchTestimonialStartXRef.current === null) return;
    const diffX = touchTestimonialStartXRef.current - e.changedTouches[0].clientX;
    if (diffX > 45) {
      nextTestimonial();
    } else if (diffX < -45) {
      prevTestimonial();
    }
    touchTestimonialStartXRef.current = null;
  };

  return (
    <div className="av-page selection:bg-red-800 selection:text-white">
      {/* ========================================================= */}
      {/* 1. PAGE OVERVIEW / HERO BANNER SECTION                    */}
      {/* ========================================================= */}
      <section id="aviation" className="av-hero">
        <video
          ref={heroVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={sectorAviationFlight}
          className="av-hero-media object-[65%_center]"
        >
          <source src={aviationBgVideo} type="video/mp4" />
        </video>

        {/* Front Shade Gradients for Text Readability */}
        <div aria-hidden="true" className="av-hero-shade-left" />
        <div aria-hidden="true" className="av-hero-shade-bottom" />
        <div aria-hidden="true" className="av-hero-shade-scrim" />

        <div className="av-hero-inner">
          <div className="av-hero-container">
            <div className="av-hero-content">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-400 mb-4 max-w-[38.5rem]"
              >
                <span>Admissions: 2027–28 | B.Sc Aviation | Pilot Training | BBA | MBA</span>
              </motion.p>

              <h1 className="av-hero-title">
                <span className="sm:whitespace-nowrap">
                  <BoomText text={lineOne} reduce={reduce} startDelay={0.12} />
                </span>
                <span className="mt-1 block sm:mt-2">
                  <BoomText
                    text={lineTwo}
                    reduce={reduce}
                    accent
                    startDelay={0.12 + (lineOne.length + 1) * BOOM.stagger}
                  />
                </span>
              </h1>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.95 }}
                className="av-hero-subtitle space-y-2.5 text-base sm:text-lg text-stone-200/90 max-w-[38.5rem] font-sans leading-relaxed"
              >
                <p>
                  Programmes are described as preparing students for careers in airlines, airports, customer service,
                  logistics and airport operations.
                </p>
                <p>
                  <strong className="font-semibold text-white">Enquiry support :</strong> Admissions counsellor; the page
                  states that counselling enquiries receive a reply within one working day.
                </p>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.12 }}
                className="av-hero-actions"
              >
                <button type="button" onClick={onOpenAdmissions} className="av-btn-primary">
                  Apply Now
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. KEY INSTITUTIONAL HIGHLIGHTS (Bento Grid)              */}
      {/* ========================================================= */}
      <section id="why-choose-us" className="py-20 sm:py-28 lg:py-32 bg-[#faf8f5]">
        <div className="av-section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  KEY INSTITUTIONAL HIGHLIGHTS
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Quality education,{' '}
                <span className="text-gradient-title font-medium">industry-focused learning.</span>
              </ScrollHeading>
            </div>

            <div className="max-w-xl space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
              <p>
                The college describes its approach as quality education, practical training and industry-focused
                learning.
              </p>
              <p>
                <strong className="font-bold text-stone-950">Industry collaborations:</strong> The page refers to
                Airport Authority of India collaborations and airline/airport tie-ups.
              </p>
            </div>
          </div>

          <div className="av-bento-grid">
            {/* Card 1: Left Tall Image Card */}
            <div className="av-bento-card-tall group">
              <img
                src={asetAviationStudents}
                alt="ASET College Aviation students"
                className="absolute inset-0 w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent"
              />

              <div className="relative z-10 text-white">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-400 block mb-2">
                  NATIONAL RECOGNITION &amp; RANKS
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold tracking-tight text-white mb-3 leading-snug">
                  &ldquo;India’s Most Trusted Institution for{' '}
                  <span className="text-gradient-title font-medium">Aviation Studies.&rdquo;</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-200/90 leading-relaxed font-sans mb-4">
                  The page mentions university ranks, gold medals and national awards, paired with practical exposure
                  through visits to Bengaluru, Goa, Delhi and Mumbai.
                </p>
                <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-sm text-stone-200 font-sans font-medium">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>University Ranks · Gold Medals · National Awards</span>
                </div>
              </div>
            </div>

            {/* Right 2x2 Bento Boxes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {/* Column 1: White Cards */}
              <div className="flex flex-col gap-5 sm:gap-6 justify-between">
                {/* Box 1: 5,000+ alumni */}
                <div className="av-bento-card-white">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                      GLOBAL ALUMNI NETWORK
                    </span>
                    <div className="my-2">
                      <span
                        style={{ fontFamily: 'var(--font-body)', fontWeight: 800 }}
                        className="av-bento-stat-num tracking-tight leading-none tabular-nums"
                      >
                        <span className="text-gradient-title">5,000+</span>
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    The college describes its approach as quality education, practical training and industry-focused learning.
                  </p>
                </div>

                {/* Box 2: 250+ tie-ups */}
                <div className="av-bento-card-white">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                      AIRLINE &amp; AIRPORT TIE-UPS
                    </span>
                    <div className="my-2">
                      <span
                        style={{ fontFamily: 'var(--font-body)', fontWeight: 800 }}
                        className="av-bento-stat-num tracking-tight leading-none tabular-nums"
                      >
                        <span className="text-gradient-title">250+</span>
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    The page mentions university ranks, gold medals and national awards, including the title “India’s Most Trusted
Institution for Aviation Studies.”
                  </p>
                </div>
              </div>

              {/* Column 2: Colored Cards */}
              <div className="flex flex-col gap-5 sm:gap-6 justify-between">
                {/* Box 3: 100% placement support (Red Card) */}
                <div className="av-bento-card-red">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-red-100">
                      CAREER ASSURANCE
                    </span>
                    <div className="my-2">
                      <span
                        style={{ fontFamily: 'var(--font-body)', fontWeight: 800 }}
                        className="av-bento-stat-num tracking-tight leading-none tabular-nums text-white"
                      >
                        100<span className="text-3xl sm:text-4xl font-light text-red-200">%</span>
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-red-100/90 leading-relaxed font-sans">
                    The page refers to Airport Authority of India collaborations and airline/airport tie-ups.
                  </p>
                </div>

                {/* Box 4: 4 aviation programmes & national exposure (Orange Card) */}
                <div className="av-bento-card-orange">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-100">
                      4 AVIATION PROGRAMMES
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-white tracking-tight leading-snug">
                        Bengaluru · Goa · Delhi · Mumbai
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-orange-100/90 leading-relaxed font-sans">
                    Students are said to receive practical exposure through visits to Bengaluru, Goa, Delhi and Mumbai.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. AVIATION COURSES OFFERED (Table Format)                */}
      {/* ========================================================= */}
      <section
        id="courses-offered"
        className="pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 bg-white border-t border-stone-200/90"
      >
        <div className="av-section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 mb-8 sm:mb-12 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  AVIATION PROGRAMMES
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Aviation Courses{' '}
                <span className="text-gradient-title font-medium">Offered</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="av-table-card">
            <div className="overflow-x-auto">
              <table className="w-full md:table-fixed text-left border-collapse">
                <thead>
                  <tr className="av-table-header">
                    <th scope="col" className="py-4 px-6 sm:px-8 md:w-[46%]">Course</th>
                    <th scope="col" className="py-4 px-6 sm:px-8 w-44 sm:w-52 md:w-[22%] whitespace-nowrap">Duration</th>
                    <th scope="col" className="py-4 px-6 sm:px-8 md:w-[32%]">Eligibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 text-xs sm:text-sm">
                  {COURSES_DATA.map((course) => (
                    <tr key={course.id} className="av-table-row group cursor-pointer">
                      <td className="py-4 sm:py-5 px-6 sm:px-8 font-medium text-stone-900 group-hover:text-white transition-colors duration-200">
                        <div className="flex flex-col gap-1">
                          <span className="font-serif text-sm sm:text-base text-stone-900 group-hover:text-white transition-colors leading-snug">
                            {course.name}
                          </span>
                          <span className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-stone-900 group-hover:text-red-100 font-bold transition-colors">
                            {course.categoryLabel}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 sm:py-5 px-6 sm:px-8 whitespace-nowrap">
                        <span className="av-duration-pill group-hover:bg-white group-hover:text-[#dc2626] group-hover:border-white transition-all duration-200">
                          <Clock className="w-3.5 h-3.5 shrink-0 group-hover:text-[#dc2626] transition-colors" />
                          {course.duration}
                        </span>
                      </td>

                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-stone-700 group-hover:text-white font-sans leading-relaxed transition-colors duration-200">
                        {course.eligibility}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. FLAGSHIP PROGRAMME: ZERO TO COCKPIT                    */}
      {/* ========================================================= */}
      <section
        id="zero-to-cockpit"
        className="py-20 sm:py-28 lg:py-32 bg-[#faf8f5] border-t border-stone-200/90"
      >
        <div className="av-section-container space-y-10 sm:space-y-12">
          {/* Openbrief-Inspired Split Showcase with Hover/Click Interactive Accordion */}
          <div className="rounded-[28px] sm:rounded-[36px] bg-[#12080a] text-white p-5 sm:p-8 lg:p-10 xl:p-12 shadow-2xl border border-stone-800/80 overflow-hidden relative">
            <div
              aria-hidden="true"
              className="absolute -top-28 -right-24 w-72 h-72 rounded-full bg-red-600/15 blur-3xl pointer-events-none"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-stretch">
              {/* LEFT: Rounded Framed Visual Syncing on Hover */}
              <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden bg-stone-900 border border-white/10 min-h-[280px] sm:min-h-[380px] lg:min-h-[540px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={FLAGSHIP_CARDS[activeFlagshipIdx ?? 0].id}
                    src={FLAGSHIP_CARDS[activeFlagshipIdx ?? 0].img}
                    alt={FLAGSHIP_CARDS[activeFlagshipIdx ?? 0].imgAlt}
                    initial={reduce ? false : { opacity: 0.35, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0.35 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="absolute inset-0 w-full h-full object-cover select-none"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-mono font-semibold uppercase tracking-wider text-orange-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    {FLAGSHIP_CARDS[activeFlagshipIdx ?? 0].num} · {FLAGSHIP_CARDS[activeFlagshipIdx ?? 0].eyebrow}
                  </span>
                </div>
              </div>

              {/* RIGHT: Editorial Heading + Hover/Click Expandable Rows */}
              <div className="lg:col-span-7 flex flex-col justify-between py-1">
                <div>
                  {/* Eyebrow Badge */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-orange-400 shrink-0">
                      <Plane className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-300">
                      FLAGSHIP PROGRAMME · ZERO TO COCKPIT
                    </span>
                  </div>

                  {/* Mixed Serif/Italic Headline */}
                  <ScrollHeading
                    delay={0.08}
                    className="text-3xl sm:text-4xl lg:text-[2.85rem] font-serif font-semibold tracking-tight text-white leading-[1.08] mb-4"
                  >
                    B.Sc. Aviation with{' '}
                    <span className="italic font-normal text-orange-400 block sm:inline">
                      Pilot CPL Training
                    </span>
                  </ScrollHeading>

                  <ScrollParagraph
                    delay={0.14}
                    className="text-sm sm:text-[15.5px] text-stone-300/90 leading-relaxed font-sans max-w-2xl mb-8"
                  >
                    The page presents this as a comprehensive programme designed and overseen by active Commercial
                    Pilot License (CPL) holders, intended as a structured pathway towards becoming a licensed commercial
                    pilot.
                  </ScrollParagraph>
                </div>

                {/* Expandable Numbered Rows (Hover + Click) */}
                <div className="divide-y divide-white/15 border-t border-b border-white/15">
                  {FLAGSHIP_CARDS.map((item, idx) => {
                    const isOpen = activeFlagshipIdx === idx;
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setActiveFlagshipIdx(idx)}
                        className={`group transition-colors duration-300 ${
                          isOpen ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveFlagshipIdx((prev) => (prev === idx ? null : idx))}
                          aria-expanded={isOpen}
                          className="w-full py-4 sm:py-5 px-2 sm:px-3 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                            <span
                              className={`text-xs font-mono font-semibold w-6 shrink-0 transition-colors ${
                                isOpen ? 'text-orange-400' : 'text-stone-400 group-hover:text-orange-300'
                              }`}
                            >
                              {item.num}
                            </span>
                            <span
                              className={`text-base sm:text-lg font-medium tracking-tight transition-colors ${
                                isOpen ? 'text-white' : 'text-stone-200 group-hover:text-white'
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>

                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isOpen
                                ? 'bg-[#ea580c] border border-orange-400 text-white shadow-[0_0_16px_rgba(234,88,12,0.45)] rotate-90'
                                : 'border border-white/20 bg-white/5 text-stone-300 group-hover:border-orange-400/60 group-hover:bg-orange-500/20 group-hover:text-orange-300'
                            }`}
                          >
                            {isOpen ? (
                              <X className="w-3.5 h-3.5 stroke-[2.5]" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div className="pl-12 sm:pl-14 pr-3 pb-5 space-y-3">
                                <p className="text-xs sm:text-sm text-stone-300/95 leading-relaxed font-sans">
                                  {item.desc}
                                </p>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                  {item.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] font-sans font-medium text-stone-200"
                                    >
                                      <CheckCircle2 className="w-3 h-3 text-orange-400 shrink-0" />
                                      <span>{tag}</span>
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Career Pathway & Salary Growth Stepped Staircase (Steps 1 to 3) with Straight Cross Track */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h3 className="text-xl sm:text-2xl font-serif font-semibold text-stone-900 tracking-tight">
                Career Pathway &amp; Salary Growth in India
              </h3>
            </div>

            <div
              ref={careerTrackRef}
              className="relative pt-4 sm:pt-6 pb-12 lg:pb-16 overflow-visible"
            >
              {/* Straight Point-to-Point SVG Cross Flight Track Overlay cleanly below all Step Borders */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
              >
                {careerPathD && (
                  <>
                    {/* Background Dashed Guide Line */}
                    <path
                      d={careerPathD}
                      fill="none"
                      stroke="#d6d3d1"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Scroll-Synchronized Active Red Track */}
                    <path
                      ref={careerPathRef}
                      d={careerPathD}
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={careerPathLen || 1000}
                      strokeDashoffset={(1 - careerPathProgress) * (careerPathLen || 1000)}
                    />
                    {/* Milestone Waypoints + Final Stop Point aligned to Step 3 Caption */}
                    {careerWaypoints.map((pt, wIdx) => {
                      const reached = careerPathProgress >= pt.threshold;
                      return (
                        <circle
                          key={wIdx}
                          cx={pt.x}
                          cy={pt.y}
                          r={pt.isStop ? 5.5 : 4.5}
                          fill={reached ? '#dc2626' : '#ffffff'}
                          stroke="#dc2626"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </>
                )}
              </svg>

              {/* Red Aeroplane Traveling Straight Point-to-Point (Starts Step 1 -> Stops at Step 3 Caption End) */}
              {careerPlaneState.visible && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: `${careerPlaneState.x}px`,
                    top: `${careerPlaneState.y}px`,
                    transform: `translate(-50%, -50%) rotate(${careerPlaneState.angle}deg)`,
                    willChange: 'transform, left, top',
                    transition: 'transform 0.04s linear',
                  }}
                  className="pointer-events-none z-30 select-none overflow-visible flex items-center justify-center"
                >
                  <div className="relative select-none pointer-events-none overflow-visible flex items-center justify-center w-9 sm:w-10 lg:w-11 h-auto">
                    <img
                      src={redAeroplane}
                      alt="Career Pathway Flight"
                      className="w-9 sm:w-10 lg:w-11 h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_4px_10px_rgba(220,38,38,0.4)]"
                    />
                  </div>
                </div>
              )}

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 pl-8 lg:pl-0 items-end">
                {PILOT_CAREER_PATHWAY.map((row, idx) => {
                  const stepLayoutClasses = [
                    'pb-4 lg:mb-0',
                    'pb-4 lg:mb-[64px]',
                    'pb-4 lg:mb-[128px]',
                  ][idx] || 'pb-4';

                  const stepRef =
                    idx === 0 ? careerStep1Ref : idx === 1 ? careerStep2Ref : careerStep3Ref;
                  const isPlaneOnStep = idx === activeCareerStep;
                  const isStepPassed = idx < activeCareerStep;

                  return (
                    <div
                      key={row.step}
                      ref={stepRef}
                      className={`relative border-l pl-5 sm:pl-6 lg:pr-8 flex flex-col justify-start transition-colors duration-300 ${
                        isPlaneOnStep
                          ? 'border-[#dc2626]'
                          : isStepPassed
                            ? 'border-red-400/80'
                            : 'border-stone-300/90'
                      } ${stepLayoutClasses}`}
                    >
                      <div className="flex items-center gap-2.5 mb-3">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 transition-all duration-300 ${
                            isPlaneOnStep
                              ? 'bg-[#dc2626] shadow-[0_0_8px_rgba(220,38,38,0.65)] scale-125'
                              : isStepPassed
                                ? 'bg-[#dc2626] shadow-[0_0_6px_rgba(220,38,38,0.4)]'
                                : 'bg-[#ea580c] shadow-[0_0_8px_rgba(234,88,12,0.45)]'
                          }`}
                        />
                        <span
                          className={`text-[11px] sm:text-xs font-mono font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
                            isPlaneOnStep || isStepPassed ? 'text-[#dc2626]' : 'text-stone-500'
                          }`}
                        >
                          0{idx + 1} — {row.step}
                        </span>
                      </div>

                      <h4
                        className={`text-xl sm:text-2xl lg:text-[1.6rem] font-serif font-semibold tracking-tight leading-snug mb-2.5 transition-all duration-300 ${
                          isPlaneOnStep
                            ? 'text-[#dc2626] translate-x-1'
                            : 'text-stone-900'
                        }`}
                      >
                        {row.role}
                      </h4>

                      <p
                        ref={idx === 2 ? careerStep3CaptionRef : undefined}
                        className="w-fit text-sm sm:text-[15px] text-stone-600 leading-relaxed font-sans pb-1"
                      >
                        {row.figure}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. PRACTICAL LEARNING: BEYOND THE CLASSROOM (Pinned 01-05) */}
      {/* ========================================================= */}
      <section
        id="learning-beyond"
        className="relative pb-6 sm:pb-8 lg:pb-20 bg-[#faf8f5] text-stone-900 border-t border-stone-200/90"
      >
        <div ref={learningStageRef} className="relative h-[520vh] sm:h-[460vh] lg:h-[620vh]">
          <div className="sticky top-0 h-auto lg:h-screen w-full flex flex-col justify-start lg:justify-center pt-22 sm:pt-24 lg:pt-24 pb-6 sm:pb-8 lg:pb-6 overflow-hidden bg-[#faf8f5]">
            <div className="av-section-container w-full">
              {/* Header + Progress Dots */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 sm:pb-5 lg:pb-4 mb-5 sm:mb-6 lg:mb-5 border-b border-stone-200">
                <div className="space-y-1.5">
                  <ScrollEyebrow delay={0.04} className="flex items-center">
                    <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600 block">
                      PRACTICAL AVIATION LEARNING
                    </span>
                  </ScrollEyebrow>
                  <ScrollHeading
                    delay={0.12}
                    className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
                  >
                    Practical Learning:{' '}
                    <span className="text-gradient-title font-medium">Beyond the Classroom</span>
                  </ScrollHeading>
                  <ScrollParagraph delay={0.2} className="text-xs sm:text-sm text-stone-600 font-sans">
                    ASET states that its aviation department focuses on practical aviation learning rather than classroom
                    teaching alone.
                  </ScrollParagraph>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1.5">
                    {practicalLearningItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToLearningCard(idx)}
                        aria-label={`Go to ${item.fullTitle}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          activeLearningIdx === idx
                            ? 'w-6 sm:w-7 bg-gradient-to-r from-orange-600 to-rose-600'
                            : 'w-1.5 sm:w-2 bg-stone-300 hover:bg-stone-400'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-stone-600 ml-1">
                    0{activeLearningIdx + 1} / 0{practicalLearningItems.length}
                  </span>
                </div>
              </div>

              {/* Single-Card Stage Frame: Cards 01 -> 05 slide cleanly one over another */}
              <div className="relative w-full h-[560px] sm:h-[clamp(560px,calc(100svh-14rem),1040px)] lg:h-[430px] xl:h-[470px] rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden bg-white border border-stone-200/90">
                {practicalLearningItems.map((item, idx) => (
                  <LearningStageCard
                    key={item.id}
                    item={item}
                    index={idx}
                    progress={smoothLearningProgress}
                    reduce={reduce}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. CAREER OPPORTUNITIES & AIRLINE RECRUITERS              */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-18 lg:py-32 bg-white border-t border-stone-200/90">
        <div className="av-section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Column: 10 Career Roles */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <ScrollEyebrow delay={0.04} className="flex items-center">
                  <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                    CAREER OPPORTUNITIES
                  </span>
                </ScrollEyebrow>
                <ScrollHeading
                  delay={0.12}
                  className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
                >
                  Aviation &amp; Airport{' '}
                  <span className="text-gradient-title font-medium">Career Paths</span>
                </ScrollHeading>
                <ScrollParagraph
                  delay={0.22}
                  className="text-sm sm:text-base text-stone-600 font-sans leading-relaxed pt-1"
                >
                  The page states that graduates can explore careers in airlines and airports, pursue higher studies
                  and take specialised aviation certifications.
                </ScrollParagraph>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Airport Operations',
                  'Airline Customer Service',
                  'Ticketing & Reservation',
                  'Ground Handling',
                  'Cargo & Logistics',
                  'Cabin Crew Services',
                  'Airport Hospitality',
                  'Baggage Handling',
                  'Airline Operations Management',
                  'Airport Lounge Services',
                ].map((area, idx) => (
                  <div key={idx} className="av-role-pill group">
                    <CheckCircle2 className="w-4 h-4 text-[#dc2626] group-hover:text-white transition-all duration-300 group-hover:scale-110 shrink-0" />
                    <span className="transition-colors duration-300 group-hover:text-white">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Airline Companies Named & Industry Tie-Ups */}
            <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl border border-stone-200/90 p-8 sm:p-10 flex flex-col justify-between gap-8 h-full">
              <div>
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600 block mb-2">
                  AIRLINE COMPANIES NAMED ON THE PAGE
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900 tracking-tight leading-tight mb-3">
                  Global Airlines &amp;{' '}
                  <span className="text-gradient-title font-medium">Airport Partners</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  Leading carriers and airport service partners connected with ASET Aviation programmes include{' '}
                  <strong>Emirates, Qatar Airways, Singapore Airlines, Air India, IndiGo and Lufthansa</strong>,
                  alongside domestic aviation hiring partners:
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="av-logo-card">
                  <img src={logoAiExpress} alt="Air India Express" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="av-logo-card">
                  <img src={logoAiSats} alt="Air India SATS" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="av-logo-card">
                  <img src={logoAkasa} alt="Akasa Air" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="av-logo-card">
                  <img src={logoSpicejet} alt="SpiceJet" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="av-logo-card">
                  <img src={aaiLogo} alt="Airports Authority of India" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="av-logo-card">
                  <img src={tharLogo} alt="Thar Aviation Academy" className="max-h-8 w-auto object-contain" />
                </div>
              </div>

              <div className="pt-6 border-t border-stone-200">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-500 block mb-3">
                  NAMED AIRLINES &amp; RECRUITERS
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Emirates', 'Qatar Airways', 'Singapore Airlines', 'Air India', 'IndiGo', 'Lufthansa'].map(
                    (airline, aIdx) => (
                      <span
                        key={aIdx}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-stone-300 text-xs font-semibold text-stone-800 transition-all duration-300 hover:scale-105 hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] hover:shadow-md hover:shadow-red-500/25 cursor-pointer"
                      >
                        {airline}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. STUDENT TESTIMONIALS                                   */}
      {/* ========================================================= */}
      <section
        id="testimonials"
        className="relative w-full py-16 sm:py-20 lg:py-28 bg-[#faf8f5] text-stone-900 font-serif font-semibold overflow-hidden border-t border-b border-stone-200/90 select-none"
        onTouchStart={handleTestimonialTouchStart}
        onTouchEnd={handleTestimonialTouchEnd}
        onMouseEnter={() => setIsTestimonialPaused(true)}
        onMouseLeave={() => setIsTestimonialPaused(false)}
      >
        <div className="w-full max-w-7xl lg:max-w-[1380px] xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 pb-8 sm:pb-10 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  STUDENT TESTIMONIALS
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Alumni <span className="text-gradient-title font-medium">Success Stories</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="relative rounded-[2rem] sm:rounded-[2.6rem] bg-[#12080a] border border-stone-800/80 p-3.5 sm:p-5 lg:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.32)] overflow-hidden">
            <div className="flex flex-col md:flex-row items-stretch md:min-h-[440px] lg:min-h-[470px] xl:min-h-[500px] gap-4 sm:gap-5 lg:gap-6">
              {/* LEFT CARD: Portrait */}
              <div className="w-full md:w-[310px] lg:w-[370px] xl:w-[410px] shrink-0 relative rounded-[1.6rem] sm:rounded-[2rem] overflow-hidden bg-stone-900 aspect-[4/5] sm:aspect-[16/11] md:aspect-auto md:h-auto min-h-[300px] sm:min-h-[340px] md:min-h-0 shadow-inner group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentTestimonial.id + '-img'}
                    src={currentTestimonial.image}
                    alt={currentTestimonial.authorName}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover object-top select-none transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>

                <div className="absolute top-3.5 sm:top-4 left-3.5 sm:left-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-950/75 backdrop-blur-md border border-white/15 text-white shadow-lg">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[11px] font-semibold tracking-wide">
                    {currentTestimonial.department}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="absolute bottom-3.5 sm:bottom-4 left-3.5 sm:left-4 right-3.5 sm:right-4 bg-stone-950/75 hover:bg-stone-900/90 backdrop-blur-xl border border-white/20 hover:border-white/40 text-white rounded-full py-2.5 sm:py-3 px-4 sm:px-5 flex items-center justify-between transition-all duration-300 shadow-2xl cursor-pointer select-none group/btn"
                  aria-label={`Watch testimonial video of ${currentTestimonial.authorName}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/95">
                      Watch Testimonial
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/15 group-hover/btn:bg-white/25 flex items-center justify-center transition-all duration-300">
                    <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                  </span>
                </motion.button>
              </div>

              {/* RIGHT CARD: Quote Box & Controls */}
              <div className="flex-1 relative rounded-[1.6rem] sm:rounded-[2rem] bg-[#1c1214] border border-white/10 p-5 sm:p-7 lg:p-9 xl:p-10 flex flex-col justify-between text-white overflow-hidden">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="h-9 sm:h-11 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center">
                        <img
                          src={currentTestimonial.brandLogo}
                          alt={`${currentTestimonial.brand} logo`}
                          className="h-6 sm:h-8 w-auto max-w-[130px] sm:max-w-[160px] object-contain brightness-105"
                        />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-orange-400 uppercase tracking-wider font-bold">
                          Hiring Partner
                        </div>
                        <div className="text-sm sm:text-base font-bold text-white tracking-tight">
                          {currentTestimonial.brand}
                        </div>
                      </div>
                    </div>

                    <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Campus Placement Drive</span>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTestimonial.id + '-quote'}
                      initial={{ opacity: 0, x: testimonialDirection * 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: testimonialDirection * -16 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <p className="text-base sm:text-lg lg:text-xl xl:text-[21px] font-normal text-stone-100 leading-relaxed tracking-normal select-text">
                        &ldquo;{currentTestimonial.quote}&rdquo;
                      </p>

                      <div className="pt-2">
                        <h4 className="font-serif font-semibold text-white text-lg sm:text-xl tracking-tight flex items-center gap-2">
                          <span>— {currentTestimonial.authorName}</span>
                          <BadgeCheck className="w-4 h-4 text-orange-500 inline-block" />
                        </h4>
                        <p className="text-xs sm:text-sm font-sans tracking-normal mt-0.5 text-stone-300">
                          <span className="text-orange-400 font-semibold">{currentTestimonial.authorRole}</span>
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs sm:text-sm font-bold text-stone-400 tracking-wider">
                      <span className="text-white text-sm sm:text-base font-bold">
                        {String(currentTestimonialIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-stone-600 mx-1">/</span>
                      <span>{String(TESTIMONIALS.length).padStart(2, '0')}</span>
                    </span>

                    <div className="w-16 sm:w-28 h-1.5 rounded-full bg-white/10 overflow-hidden hidden min-[420px]:block">
                      <motion.div
                        className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 rounded-full"
                        initial={false}
                        animate={{
                          width: `${((currentTestimonialIdx + 1) / TESTIMONIALS.length) * 100}%`,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={prevTestimonial}
                      className="w-10 sm:w-11 h-10 sm:h-11 rounded-full border border-white/20 hover:border-orange-500 hover:text-orange-400 hover:bg-orange-500/10 flex items-center justify-center text-white transition-all duration-200 active:scale-95 cursor-pointer focus:outline-hidden"
                      aria-label="Previous testimonial"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextTestimonial}
                      className="w-10 sm:w-11 h-10 sm:h-11 rounded-full border border-white/20 hover:border-orange-500 hover:text-orange-400 hover:bg-orange-500/10 flex items-center justify-center text-white transition-all duration-200 active:scale-95 cursor-pointer focus:outline-hidden"
                      aria-label="Next testimonial"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Spotlight Modal */}
        <AnimatePresence>
          {isVideoOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl"
              onClick={() => setIsVideoOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 16 }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-[#12080a] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
              >
                <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-black/40">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif font-semibold text-white text-sm sm:text-base">
                      {currentTestimonial.authorName} · Verified Alumni Spotlight
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (testimonialVideoRef.current) {
                          testimonialVideoRef.current.muted = !isTestimonialMuted;
                          setIsTestimonialMuted(!isTestimonialMuted);
                        }
                      }}
                      className="p-1.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      aria-label={isTestimonialMuted ? 'Unmute video' : 'Mute video'}
                    >
                      {isTestimonialMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVideoOpen(false)}
                      className="p-1.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      aria-label="Close video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative aspect-video bg-black flex items-center justify-center">
                  <video
                    ref={testimonialVideoRef}
                    src={currentTestimonial.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-stone-950/80 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.authorName}
                      className="w-10 h-10 rounded-full object-cover object-top border border-white/20"
                    />
                    <div>
                      <h4 className="font-bold text-white text-sm sm:text-base">{currentTestimonial.authorName}</h4>
                      <p className="text-xs text-stone-400">{currentTestimonial.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src={currentTestimonial.brandLogo}
                      alt={currentTestimonial.brand}
                      className="h-6 w-auto max-w-[100px] object-contain brightness-105"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ========================================================= */}
      {/* 8. AVIATION PARTNERS & MoUs                               */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-22 lg:py-24 bg-white border-t border-stone-200/90">
        <div className="av-section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  INDUSTRY &amp; ACADEMIC COLLABORATIONS
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Aviation Partners &amp;{' '}
                <span className="text-gradient-title font-medium">MoUs</span>
              </ScrollHeading>
            </div>

            <p className="max-w-xl text-xs sm:text-sm lg:text-[15px] text-stone-600 leading-relaxed font-sans">
              The webpage displays the following organisations as aviation partners and MoU-related entities:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { name: 'Airports Authority of India', logo: aaiLogo },
              { name: 'INTI International University', logo: intiLogo },
              { name: 'Shinawatra University', logo: shinawatraLogo },
              { name: 'Aerospace & Aviation Sector Skill Council', logo: aasscLogo },
              { name: 'Thar Aviation', logo: tharLogo },
              { name: 'Air India SATS', logo: logoAiSats },
              { name: 'IndiGo', logo: null },
            ].map((partner) => (
              <div
                key={partner.name}
                className="rounded-2xl bg-[#faf8f5] border border-stone-200/90 p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-3 hover:border-red-300 hover:shadow-md hover:shadow-red-900/5 transition-all"
              >
                {partner.logo ? (
                  <div className="h-12 flex items-center justify-center">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-11 w-auto max-w-[140px] object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-12 flex items-center justify-center">
                    <span className="px-4 py-1.5 rounded-full bg-white border border-stone-200 text-sm font-serif font-bold text-[#1b3668] tracking-wide">
                      {partner.name}
                    </span>
                  </div>
                )}
                <span className="text-xs sm:text-[13px] font-sans font-semibold text-stone-800 leading-snug">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. ADMISSION PROCESS – 2027–28                            */}
      {/* ========================================================= */}
      <section
        ref={admissionSectionRef}
        id="how-it-works"
        className="relative w-full overflow-hidden bg-[#faf8f5] text-stone-900 py-20 sm:py-24 lg:py-32 select-none border-t border-b border-stone-200/90"
      >
        <div id="admissions-process" className="absolute -top-24 pointer-events-none" />
        <div id="admissions" className="absolute -top-24 pointer-events-none" />

        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-orange-500/10 via-rose-500/8 to-transparent blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-10 w-[450px] h-[450px] rounded-full bg-orange-500/8 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-10 right-10 w-[480px] h-[480px] rounded-full bg-rose-500/8 blur-3xl pointer-events-none"
        />

        <svg
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          viewBox="0 0 1440 1200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M-50 100 C 400 300, 800 150, 1500 250 C 1300 650, 900 850, 1450 1150 C 950 1050, 600 1180, 200 1100 C 450 750, 100 500, -50 100 Z"
            fill="url(#avLightWaveGrad)"
          />
          <defs>
            <radialGradient id="avLightWaveGrad" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#ea580c" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#e1144b" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        <div className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between pb-3.5 border-b border-stone-200/90 mb-8 sm:mb-10">
            <span className="text-xs sm:text-sm font-sans uppercase tracking-widest text-stone-500 font-bold">
              Admissions Process
            </span>
            <span className="text-xs sm:text-sm font-sans font-bold text-amber-800">
              2027–28 Session
            </span>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20 space-y-3">
            <ScrollEyebrow delay={0.04} className="flex items-center justify-center">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                ADMISSION WORKFLOW &amp; ENROLMENT STAGES
              </span>
            </ScrollEyebrow>

            <ScrollHeading
              delay={0.12}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
            >
              Your Step-by-Step Pathway to{' '}
              <span className="text-gradient-title font-medium">
                Admission Process – 2027–28
              </span>
            </ScrollHeading>

            <ScrollParagraph
              delay={0.2}
              className="text-sm sm:text-base text-stone-600 leading-relaxed font-sans max-w-2xl mx-auto"
            >
              Counselling enquiries receive a reply within one working day, guiding you from eligibility verification to
              enrollment across Chennai and Coimbatore campuses.
            </ScrollParagraph>

            <ScrollAction
              delay={0.28}
              className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-sans text-stone-600"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Academically Supported by Alagappa University</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">250+ Airline &amp; Airport Tie-Ups</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">100% Placement Support</span>
              </div>
            </ScrollAction>
          </div>

          <div className="relative">
            {/* Background Guide Track & Scroll-Synchronized Red Track Spine */}
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-7 md:left-1/2 -translate-x-1/2 top-4 bottom-8 w-[3px] pointer-events-none z-10"
            >
              <div className="w-[2px] h-full mx-auto bg-stone-300/80 rounded-full" />
              <motion.div
                style={{
                  scaleY: smoothAdmissionProgress,
                  transformOrigin: 'top',
                  willChange: 'transform',
                }}
                className="absolute inset-0 w-full h-full bg-red-600 rounded-full"
              />
            </div>

            {/* Aeroplane Traveling Unit synchronized directly with Red Line Tip */}
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-7 md:left-1/2 -translate-x-1/2 top-4 bottom-8 w-0 pointer-events-none z-30 overflow-visible flex justify-center"
            >
              <motion.div
                style={{
                  top: planeTop,
                  willChange: 'top',
                }}
                className="absolute left-0 -translate-x-1/2 -translate-y-2 pointer-events-none select-none flex flex-col items-center overflow-visible"
              >
                <div className="relative select-none pointer-events-none overflow-visible flex items-center justify-center w-8 sm:w-10 md:w-11 h-auto">
                  {/* Glowing Laser Beacon at Tail */}
                  <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444] z-10 flex items-center justify-center pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
                  </div>

                  {/* Crisp Transparent Red Aeroplane Image pointing straight down */}
                  <img
                    src={redAeroplane}
                    alt="Admissions Flight"
                    className="w-8 sm:w-10 md:w-11 h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_4px_10px_rgba(220,38,38,0.25)]"
                  />
                </div>
              </motion.div>
            </div>

            {/* 4 Admissions Process Steps */}
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">
              {admissionProcessSteps.map((step, idx) => {
                const Icon = step.icon;
                const isEven = idx % 2 === 0;
                const isCurrent = idx === activeAdmissionStep;
                const isPassed = idx < activeAdmissionStep;

                return (
                  <div
                    key={step.step}
                    className="relative flex items-center md:justify-between group"
                  >
                    {/* Centered Timeline Node directly on Spine */}
                    <div className="absolute left-5 sm:left-7 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCurrent
                            ? 'bg-white border-2 border-red-600 text-red-600 shadow-md shadow-red-600/30 scale-110'
                            : isPassed
                              ? 'bg-red-50 border-2 border-red-600 text-red-700 shadow-xs'
                              : 'bg-white border-2 border-stone-300/90 text-stone-400 shadow-xs'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 transition-transform" />
                      </div>
                    </div>

                    {/* Step Card Wrapper (Alternating Left/Right) */}
                    <div
                      className={`w-full md:w-[46%] pl-11 sm:pl-14 md:pl-0 ${
                        isEven
                          ? 'md:mr-auto md:pr-6 lg:pr-8'
                          : 'md:ml-auto md:pl-6 lg:pl-8'
                      }`}
                    >
                      <div
                        className={`relative p-5 sm:p-6 md:p-6.5 rounded-2xl bg-white border transition-all duration-300 overflow-hidden ${
                          isCurrent
                            ? 'border-red-500/70 shadow-[0_10px_28px_rgba(220,38,38,0.12)] ring-1 ring-red-500/25'
                            : 'border-stone-200/90 shadow-[0_3px_12px_rgba(0,0,0,0.03)] hover:border-red-500/40 hover:shadow-[0_6px_18px_rgba(185,28,28,0.05)]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-red-500/5 blur-xl pointer-events-none"
                        />

                        <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-3 gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-serif font-bold text-lg sm:text-xl md:text-2xl tracking-tight whitespace-nowrap ${
                                isCurrent ? 'text-red-700' : 'text-stone-900'
                              }`}
                            >
                              {step.step}
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 font-semibold border border-stone-200/80 whitespace-nowrap">
                              {step.milestone}
                            </span>
                          </div>

                          {isCurrent ? (
                            <span className="text-[11px] sm:text-xs font-sans font-bold text-red-700 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200/70 whitespace-nowrap">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                              <span>Active Step</span>
                            </span>
                          ) : isPassed ? (
                            <span className="text-[11px] sm:text-xs font-sans font-semibold text-emerald-700 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 whitespace-nowrap">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Completed</span>
                            </span>
                          ) : (
                            <span className="text-[11px] sm:text-xs font-sans font-medium text-stone-400 px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200/60 whitespace-nowrap">
                              Upcoming
                            </span>
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h3 className="text-base sm:text-lg md:text-xl font-serif font-semibold text-stone-900 tracking-tight leading-snug">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm sm:text-[14.5px] text-stone-600 leading-relaxed font-sans">
                            {step.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. CAMPUS DETAILS & CONTACT                               */}
      {/* ========================================================= */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#FAF9F5] border-t border-stone-200/90 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-red-500/5 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none"
        />

        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-stone-200/80 mb-10 sm:mb-12">
            <div className="space-y-2 max-w-xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  CAMPUS DETAILS
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Campus Details &amp;{' '}
                <span className="text-gradient-title font-medium">Contact</span>
              </ScrollHeading>
            </div>
          </div>

          <div
            ref={contactSectionRef}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-xl lg:max-w-none mx-auto relative"
          >
            {/* Card 1: Chennai Campus */}
            <motion.div
              style={
                reduce
                  ? {}
                  : isDesktopContact
                    ? { x: contactChennaiX, scale: contactSideScale, opacity: contactSideOpacity }
                    : { y: contactChennaiY, scale: contactSideScale, opacity: contactSideOpacity }
              }
              className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-white border border-stone-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:border-stone-300 transition-shadow flex flex-col justify-between relative z-10 will-change-transform"
            >
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    Campus Location
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
                    Chennai Campus
                  </h3>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Address
                  </span>
                  <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed font-sans font-medium">
                    No: 28, Irulapalayam, Kuthambakkam, Chennai – 600124
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Phone
                  </span>
                  <a
                    href="tel:+919159499973"
                    className="text-base sm:text-lg font-sans font-bold text-stone-900 hover:text-orange-600 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>+91 91594 99973 / 74</span>
                  </a>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="tel:+919159499973"
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-sans font-semibold text-xs sm:text-sm shadow-sm transition-all group"
                >
                  <span>Call Chennai Campus</span>
                  <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Card 2: Coimbatore Campus */}
            <div className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-white border border-stone-300/80 shadow-[0_14px_40px_rgba(0,0,0,0.09)] hover:shadow-[0_18px_48px_rgba(0,0,0,0.13)] hover:border-stone-400 transition-all flex flex-col justify-between relative z-20">
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    Campus Location
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
                    Coimbatore Campus
                  </h3>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Address
                  </span>
                  <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed font-sans font-medium">
                    Varathaiyangar Palayam, Saravanampatti, Coimbatore – 641110
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Phone
                  </span>
                  <a
                    href="tel:+919159499975"
                    className="text-base sm:text-lg font-sans font-bold text-stone-900 hover:text-orange-600 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>+91 91594 99975 / 77</span>
                  </a>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="tel:+919159499975"
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-sans font-semibold text-xs sm:text-sm shadow-sm transition-all group"
                >
                  <span>Call Coimbatore Campus</span>
                  <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>

            {/* Card 3: General Contact */}
            <motion.div
              style={
                reduce
                  ? {}
                  : isDesktopContact
                    ? { x: contactGeneralX, scale: contactSideScale, opacity: contactSideOpacity }
                    : { y: contactGeneralY, scale: contactSideScale, opacity: contactSideOpacity }
              }
              className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-gradient-to-br from-[#dc2626] via-[#b91c1c] to-[#991b1b] text-white shadow-xl shadow-red-950/20 ring-1 ring-red-400/30 flex flex-col justify-between relative z-10 overflow-hidden will-change-transform"
            >
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none"
              />

              <div className="relative z-10 space-y-5">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200 flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Admissions Counsellor
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white">
                    General contact
                  </h3>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200/80 block">
                    Phone
                  </span>
                  <a
                    href="tel:+919159499973"
                    className="text-base sm:text-lg font-sans font-bold text-white hover:text-amber-200 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>+91 91594 99973</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200/80 block">
                    Email
                  </span>
                  <a
                    href="mailto:contact@asetsafety.ac.in"
                    className="text-sm sm:text-base font-sans font-semibold text-white hover:underline flex items-center gap-2 break-all"
                  >
                    <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>contact@asetsafety.ac.in</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200/80 block">
                    Website
                  </span>
                  <a
                    href="https://asetsafety.ac.in/aviation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-sans font-semibold text-white hover:underline flex items-center gap-2 break-all"
                  >
                    <Globe className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>https://asetsafety.ac.in/aviation</span>
                  </a>
                </div>
              </div>

              <div className="pt-8 relative z-10 space-y-2.5">
                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-sans font-bold text-xs sm:text-sm shadow-md transition-all group cursor-pointer"
                >
                  <span>Apply Now</span>
                  <span className="w-7 h-7 rounded-full bg-[#b91c1c] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-sans font-semibold">
                  <button
                    type="button"
                    onClick={onOpenAdmissions}
                    className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer text-center truncate"
                  >
                    Download Brochure
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAdmissions}
                    className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer text-center truncate"
                  >
                    Free Counselling
                  </button>
                  <a
                    href="https://wa.me/919159499973"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors text-center truncate"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 10. FREQUENTLY ASKED QUESTIONS                            */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-18 lg:py-32 bg-white border-t border-stone-200/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-stone-200">
            <ScrollEyebrow delay={0.04} className="flex items-center justify-center">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                FAQ &amp; ADMISSIONS ADVICE
              </span>
            </ScrollEyebrow>
            <ScrollHeading
              delay={0.12}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight mt-3"
            >
              Frequently Asked <span className="text-gradient-title font-medium">Questions</span>
            </ScrollHeading>
            <ScrollParagraph
              delay={0.22}
              className="text-sm sm:text-base text-stone-600 mt-3 max-w-xl mx-auto font-sans leading-relaxed"
            >
              Clear answers to common questions about ASET’s Aviation degree, Zero to Cockpit CPL Pilot Training, DGCA
              Ground Classes, and Airline &amp; Airport Management programmes.
            </ScrollParagraph>
          </div>

          <div className="space-y-3.5 sm:space-y-4 max-w-4xl mx-auto">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  layout
                  initial={false}
                  animate={{
                    scale: isOpen ? 1.01 : 1,
                  }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer select-none ${
                    isOpen
                      ? 'bg-gradient-to-br from-[#dc2626] via-[#b91c1c] to-[#991b1b] text-white border-red-600 shadow-xl shadow-red-950/25 ring-1 ring-red-400/30'
                      : 'bg-white border-stone-200/90 text-stone-900 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-red-400 hover:shadow-md hover:-translate-y-0.5'
                  }`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <div className="p-5 sm:p-6 sm:px-7">
                    <div className="w-full flex items-center justify-between text-left gap-4">
                      <h4
                        className={`font-serif text-base sm:text-lg lg:text-[19px] font-semibold leading-snug transition-colors duration-200 ${
                          isOpen ? 'text-white' : 'text-stone-900 group-hover:text-red-600'
                        }`}
                      >
                        {item.q}
                      </h4>
                      <span
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? 'bg-white text-[#dc2626] shadow-sm rotate-180'
                            : 'bg-stone-100 text-stone-500 border border-stone-200 group-hover:bg-red-50 group-hover:text-red-600 group-hover:border-red-300'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, y: -4 }}
                          animate={{ height: 'auto', opacity: 1, y: 0 }}
                          exit={{ height: 0, opacity: 0, y: -4 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3.5 mt-3 border-t border-white/20 text-red-50/95 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-sans pr-2">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
};
