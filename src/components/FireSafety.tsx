import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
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
  Compass,
  Phone,
  Mail,
  MapPin,
  FileCheck2,
  ChevronDown,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

// Brand Assets & Video
import safetyTeam from '../assets/images/aset-life/home-adm-safety-team.webp';
import fireEngineVideo from '../assets/videos/Fire-engine-2.mp4';
import fireTruckIcon from '../assets/images/fire-truck-icon.png';
import student from '../assets/images/aset-student-img.jpg';

// Section 5 Practical Learning Background Images
import labImg from '../assets/images/fire-testing-lab.jpg';
import fireTrainingImg from '../assets/images/fire-safety-training.jpg';
import asetGraduationImg from '../assets/images/aset-graduation.jpg';

// Student Success Stories Avatars
import alumniHakkim from '../assets/images/fs-alumni-hakkim.webp';
import alumniGopinath from '../assets/images/fs-alumni-gopinath.webp';
import alumniPratheesh from '../assets/images/fs-alumni-pratheesh.webp';
import alumniJeeva from '../assets/images/fs-alumni-jeeva.webp';

// Recruiter & Partner Logos
import logoSprCity from '../assets/images/placement-partners/fs-co-sprcity.webp';
import fsLogoCasagrand from '../assets/images/placement-partners/fs-logo-casagrand.png';
import fsLogoTenneco from '../assets/images/placement-partners/fs-logo-tenneco.png';
import fsLogoZoho from '../assets/images/placement-partners/fs-logo-zoho.png';
import lgLogoNtc from '../assets/images/placement-partners/lg-logo-ntc.png';
import fsLogoDlf from '../assets/images/placement-partners/fs-logo-dlf.png';

// Import FireSafety CSS Stylesheet
import './FireSafety.css';

// Import Home Page Typography Components
import {
  ScrollHeading,
  ScrollParagraph,
  ScrollEyebrow,
  ScrollAction,
} from './ScrollTypography';

interface FireSafetyProps {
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
          <span key={`${word}-${wi}`} className={wi < words.length - 1 ? 'inline-block mr-[0.28em]' : 'inline-block'}>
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

function AnimatedCounter({
  from,
  to,
  duration = 2,
  suffix = '+',
  suffixColor = 'text-[#dc2626]',
  reduce = false,
}: {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
  suffixColor?: string;
  reduce?: boolean;
}) {
  const [count, setCount] = useState(reduce ? to : from);
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (reduce) {
      setCount(to);
      return;
    }
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = easeOutCubic(progress);
      const current = Math.round(from + (to - from) * eased);
      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setCount(to);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, from, to, duration, reduce]);

  return (
    <div
      ref={ref}
      style={{ fontFamily: 'var(--font-body)', fontWeight: 800 }}
      className="text-[clamp(2rem,1.4rem+2.2vw,3rem)] tracking-tight leading-none tabular-nums select-none"
    >
      <span className="text-gradient-title">
        {count}
        {suffix}
      </span>
    </div>
  );
}

interface CourseItem {
  id: string;
  category: 'ug' | 'pg' | 'diploma' | 'certification';
  name: string;
  duration: string;
  eligibility: string;
  description: string;
  tags: string[];
}

const COURSES_DATA: CourseItem[] = [
  {
    id: 'bsc-fism',
    category: 'ug',
    name: 'B.Sc. Fire & Industrial Safety Management',
    duration: '3 Years',
    eligibility: '12th Standard (Higher Secondary)',
    description: 'Premier undergraduate degree combining fire engineering, industrial safety inspection, emergency mitigation, and occupational health compliance.',
    tags: ['Flagship UG', 'Full Practical Drills', 'Placement Driven'],
  },
  {
    id: 'bsc-lateral',
    category: 'ug',
    name: 'B.Sc. Fire & Industrial Safety Management (Lateral Entry)',
    duration: '2 Years',
    eligibility: 'DOTE 3-Year Any Diploma',
    description: 'Direct second-year entry for technical diploma holders to fast-track their bachelor’s degree in fire and safety management.',
    tags: ['Lateral Entry', 'Fast Track', 'DOTE Approved'],
  },
  {
    id: 'msc-ish',
    category: 'pg',
    name: 'M.Sc. Industrial Safety & Hygiene',
    duration: '2 Years',
    eligibility: 'UG in Physics / Chemistry / Safety; B.E. / B.Tech',
    description: 'Postgraduate program focusing on industrial toxicology, environmental hygiene, ergonomic safety assessments, and hazard audit methodologies.',
    tags: ['Advanced PG', 'Plant Audits', 'EHS Leadership'],
  },
  {
    id: 'mba-eis',
    category: 'pg',
    name: 'MBA Environment & Industrial Safety',
    duration: '2 Years',
    eligibility: 'Any Recognized Degree',
    description: 'Executive management curriculum preparing senior safety directors, ESG consultants, and enterprise disaster risk managers.',
    tags: ['Corporate Leadership', 'ESG & Safety', 'Executive'],
  },
  {
    id: 'diploma-3yr',
    category: 'diploma',
    name: 'Diploma in Fire & Industrial Safety',
    duration: '3 Years',
    eligibility: '10th Standard (SSLC)',
    description: 'Foundation polytechnic safety diploma with extensive simulator training, fire engine pump handling, and rescue drills.',
    tags: ['After 10th', 'Hands-on Drills', 'Direct Industry Entry'],
  },
  {
    id: 'pg-diploma',
    category: 'diploma',
    name: 'Post Graduate Diploma in Fire & Industrial Safety',
    duration: '1 Year',
    eligibility: 'B.E. / B.Tech / Any Graduate Degree',
    description: 'Intensive 1-year postgraduate technical qualification designed for engineers and graduates seeking rapid safety officer roles.',
    tags: ['1-Year Fast Track', 'Engineering Grad', 'High Demand'],
  },
  {
    id: 'diploma-1yr',
    category: 'diploma',
    name: 'Diploma Course in Fire & Industrial Safety',
    duration: '1 Year',
    eligibility: '10th Standard & Above',
    description: 'Short-term technical training covering fire extinguishers, PPE, smoke room search, and basic industrial risk management.',
    tags: ['10th Standard & Above', 'Quick Entry', 'Certified'],
  },
  {
    id: 'certifications',
    category: 'certification',
    name: 'NEBOSH, HABC, AOSH, IOSH & Lead Auditor Courses',
    duration: '15 Days / 1 Week',
    eligibility: 'Ask the Admissions Team (Open to Cadets & Professionals)',
    description: 'Globally recognized international certifications enabling safety officer eligibility across UAE, Qatar, Oman, and multinational plant sites.',
    tags: ['Global Recognition', 'Gulf Standard', 'Lead Auditor'],
  },
];

const TESTIMONIALS = [
  {
    id: 'hakkim',
    brand: 'SPR City',
    brandLogo: logoSprCity,
    quote:
      'I believe this is a very good institution, for students to update their knowledge and settle well in their future career. I would personally like to thank all the faculty members and the placement team for the wonderful support, guidance, and drive provided throughout my studies.',
    authorName: 'Hakkim Mahmood B',
    authorRole: 'Safety Officer · SPR City',
    department: 'Fire & Industrial Safety',
    image: alumniHakkim,
    videoUrl: fireEngineVideo,
  },
  {
    id: 'gopinath',
    brand: 'Tenneco Clean Air India Limited',
    brandLogo: fsLogoTenneco,
    quote:
      'ASET College has created a wonderful opportunity for me. I have grown academically through industrial visits and various training programs. I sincerely thank the college management for providing this great opportunity. I am proud to study at this college.',
    authorName: 'Gopinath S',
    authorRole: 'Safety Engineer · Tenneco Clean Air India Limited',
    department: 'Fire & Industrial Safety',
    image: alumniGopinath,
    videoUrl: fireEngineVideo,
  },
  {
    id: 'pratheesh',
    brand: 'NTC Logistics Pvt Limited',
    brandLogo: lgLogoNtc,
    quote:
      'The placement opportunities at our college are quite impressive and improve every year. The faculty support and live industrial simulations gave me immense confidence during company interviews.',
    authorName: 'S. Pratheesh',
    authorRole: 'EHS Executive · NTC Logistics Pvt Limited',
    department: 'Fire & Industrial Safety',
    image: alumniPratheesh,
    videoUrl: fireEngineVideo,
  },
  {
    id: 'jeeva',
    brand: 'SPR Construction',
    brandLogo: logoSprCity,
    quote:
      'I have been placed as a Safety Officer at SPR Construction through the campus placement drive. The college fulfilled its commitment by arranging on-campus placement in a reputed company with a good salary for freshers. I sincerely thank all the faculty members.',
    authorName: 'J. Jeeva',
    authorRole: 'Safety Officer · SPR Construction',
    department: 'Fire & Industrial Safety',
    image: alumniJeeva,
    videoUrl: fireEngineVideo,
  },
];

const FAQ_ITEMS = [
  {
    q: 'What Fire and Safety courses does ASET offer?',
    a: 'ASET offers B.Sc. Fire & Industrial Safety Management, Diploma and Post Graduate Diploma programmes, plus M.Sc. Industrial Safety & Hygiene and MBA in Environment & Industrial Safety.',
  },
  {
    q: 'What is the best Fire and Safety course in Chennai and Coimbatore?',
    a: 'ASET offers multiple Fire and Industrial Safety programmes in Tamil Nadu, including B.Sc., M.Sc., Diploma and Post Graduate Diploma options.',
  },
  {
    q: 'Is there a Fire and Safety institute in Chennai and Coimbatore at ASET?',
    a: 'ASET’s Chennai campus is located at Kuthambakkam, Chennai, and its programme portfolio includes Fire & Industrial Safety education.',
  },
  {
    q: 'Does ASET offer a Fire and Safety course with placement?',
    a: 'ASET states that it provides placement assistance and describes a dedicated Placement Department with industry partnerships and career-focused training',
  },
  {
    q: 'What is the eligibility for Fire and Industrial Safety courses at ASET?',
    a: 'Eligibility varies by programme: the webpage lists options from 10th and 12th standard to diploma, B.E./B.Tech and any-degree entry routes.',
  },
  {
    q: 'Does ASET offer a Safety Engineering course?',
    a: 'ASET’s webpage lists Fire & Industrial Safety and Industrial Safety & Hygiene programmes.',
  },
  {
    q: 'Does ASET offer MBA in Industrial Safety Management?',
    a: 'ASET offers MBA – Environment & Industrial Safety, combining management education with an industrial safety and environmental focus',
  },
  {
    q: 'Which Industrial Safety certifications are available at ASET?',
    a: 'ASET lists NEBOSH, HABC, AOSH, IOSH and Lead Auditor courses with durations of 15 days or one week, depending on the course.',
  },
  {
    q: 'What Industrial Safety programmes are available after graduation?',
    a: 'Graduates can consider ASET’s M.Sc. Industrial Safety & Hygiene, MBA – Environment & Industrial Safety, or the listed professional Diploma in Occupational Health & Safety',
  },
];

export const FireSafety: React.FC<FireSafetyProps> = ({ onOpenAdmissions }) => {
  const reduce = useReducedMotion() ?? false;
  const lineOne = 'ASET holds the line';
  const lineTwo = 'when the alarm does.';

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isDesktopContact, setIsDesktopContact] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktopContact(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const admissionSectionRef = useRef<HTMLDivElement | null>(null);
  const admissionTimelineRef = useRef<HTMLDivElement | null>(null);

  const card1Ref = useRef<HTMLDivElement | null>(null);
  const card2Ref = useRef<HTMLDivElement | null>(null);
  const card3Ref = useRef<HTMLDivElement | null>(null);
  const card4Ref = useRef<HTMLDivElement | null>(null);

  const path1Ref = useRef<SVGPathElement | null>(null);
  const path2Ref = useRef<SVGPathElement | null>(null);
  const path3Ref = useRef<SVGPathElement | null>(null);

  const [activeAdmissionStep, setActiveAdmissionStep] = useState(0);
  const [path1D, setPath1D] = useState('');
  const [path2D, setPath2D] = useState('');
  const [path3D, setPath3D] = useState('');

  const [len1, setLen1] = useState(0);
  const [len2, setLen2] = useState(0);
  const [len3, setLen3] = useState(0);

  const [seg1Progress, setSeg1Progress] = useState(0);
  const [seg2Progress, setSeg2Progress] = useState(0);
  const [seg3Progress, setSeg3Progress] = useState(0);

  const [planeState, setPlaneState] = useState<{
    x: number;
    y: number;
    angle: number;
    visible: boolean;
  }>({
    x: 0,
    y: 0,
    angle: -90,
    visible: false,
  });

  const ADMISSION_EXIT_OFFSET_Y = 46;

  const updateAdmissionCurve = () => {
    if (
      !admissionTimelineRef.current ||
      !card1Ref.current ||
      !card2Ref.current ||
      !card3Ref.current ||
      !card4Ref.current
    ) {
      return;
    }

    const containerRect = admissionTimelineRef.current.getBoundingClientRect();
    const isMobile = window.innerWidth < 768;

    const r1 = card1Ref.current.getBoundingClientRect();
    const r2 = card2Ref.current.getBoundingClientRect();
    const r3 = card3Ref.current.getBoundingClientRect();
    const r4 = card4Ref.current.getBoundingClientRect();

    const c1 = {
      left: r1.left - containerRect.left,
      right: r1.right - containerRect.left,
      top: r1.top - containerRect.top,
      bottom: r1.bottom - containerRect.top,
      width: r1.width,
      height: r1.height,
    };
    const c2 = {
      left: r2.left - containerRect.left,
      right: r2.right - containerRect.left,
      top: r2.top - containerRect.top,
      bottom: r2.bottom - containerRect.top,
      width: r2.width,
      height: r2.height,
    };
    const c3 = {
      left: r3.left - containerRect.left,
      right: r3.right - containerRect.left,
      top: r3.top - containerRect.top,
      bottom: r3.bottom - containerRect.top,
      width: r3.width,
      height: r3.height,
    };
    const c4 = {
      left: r4.left - containerRect.left,
      right: r4.right - containerRect.left,
      top: r4.top - containerRect.top,
      bottom: r4.bottom - containerRect.top,
      width: r4.width,
      height: r4.height,
    };

    const R = 26;

    if (isMobile) {
      const x = Math.max(16, c1.left + 24);
      setPath1D(`M ${x} ${c1.bottom} V ${c2.top}`);
      setPath2D(`M ${x} ${c2.bottom} V ${c3.top}`);
      setPath3D(`M ${x} ${c3.bottom} V ${c4.top}`);
    } else {
      const startX1 = c1.right;
      const startY1 = c1.top + ADMISSION_EXIT_OFFSET_Y;
      const targetX1 = c2.left + c2.width * 0.5;
      const targetY1 = c2.top;
      const p1 = `M ${startX1} ${startY1} H ${targetX1 - R} A ${R} ${R} 0 0 1 ${targetX1} ${startY1 + R} V ${targetY1}`;

      const startX2 = c2.left;
      const startY2 = c2.top + ADMISSION_EXIT_OFFSET_Y;
      const targetX2 = c3.left + c3.width * 0.5;
      const targetY2 = c3.top;
      const p2 = `M ${startX2} ${startY2} H ${targetX2 + R} A ${R} ${R} 0 0 0 ${targetX2} ${startY2 + R} V ${targetY2}`;

      const startX3 = c3.right;
      const startY3 = c3.top + ADMISSION_EXIT_OFFSET_Y;
      const targetX3 = c4.left + c4.width * 0.5;
      const targetY3 = c4.top;
      const p3 = `M ${startX3} ${startY3} H ${targetX3 - R} A ${R} ${R} 0 0 1 ${targetX3} ${startY3 + R} V ${targetY3}`;

      setPath1D(p1);
      setPath2D(p2);
      setPath3D(p3);
    }
  };

  useEffect(() => {
    const timer = setTimeout(updateAdmissionCurve, 100);
    const handleResize = () => updateAdmissionCurve();
    window.addEventListener('resize', handleResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && admissionTimelineRef.current) {
      observer = new ResizeObserver(() => updateAdmissionCurve());
      observer.observe(admissionTimelineRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let l1 = 0;
    let l2 = 0;
    let l3 = 0;
    if (path1Ref.current) {
      try {
        l1 = path1Ref.current.getTotalLength();
        setLen1(l1);
      } catch {}
    }
    if (path2Ref.current) {
      try {
        l2 = path2Ref.current.getTotalLength();
        setLen2(l2);
      } catch {}
    }
    if (path3Ref.current) {
      try {
        l3 = path3Ref.current.getTotalLength();
        setLen3(l3);
      } catch {}
    }

    if (path1Ref.current && l1 > 0) {
      const pt = path1Ref.current.getPointAtLength(0);
      setPlaneState({
        x: pt.x,
        y: pt.y,
        angle: -90,
        visible: true,
      });
    }
  }, [path1D, path2D, path3D]);

  const { scrollYProgress: admissionScrollProgress } = useScroll({
    target: admissionSectionRef,
    offset: ['start 65%', 'end 75%'],
  });

  const smoothAdmissionProgress = useSpring(admissionScrollProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const mobileTruckTop = useTransform(smoothAdmissionProgress, [0, 1], ['0%', '100%']);

  const calcAngle = (pathEl: SVGPathElement, dist: number, totalLen: number) => {
    const delta = 3;
    const pBefore = pathEl.getPointAtLength(Math.max(0, dist - delta));
    const pAfter = pathEl.getPointAtLength(Math.min(totalLen, dist + delta));
    const dx = pAfter.x - pBefore.x;
    const dy = pAfter.y - pBefore.y;
    if (dx === 0 && dy === 0) return 0;
    return Math.atan2(dy, dx) * (180 / Math.PI) - 90;
  };

  useMotionValueEvent(smoothAdmissionProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));

    if (clamped < 0.28) {
      setActiveAdmissionStep(0);
    } else if (clamped < 0.58) {
      setActiveAdmissionStep(1);
    } else if (clamped < 0.84) {
      setActiveAdmissionStep(2);
    } else {
      setActiveAdmissionStep(3);
    }

    const p1 = Math.min(1, Math.max(0, clamped / 0.33));
    const p2 = clamped <= 0.33 ? 0 : Math.min(1, Math.max(0, (clamped - 0.33) / 0.33));
    const p3 = clamped <= 0.66 ? 0 : Math.min(1, Math.max(0, (clamped - 0.66) / 0.34));

    setSeg1Progress(p1);
    setSeg2Progress(p2);
    setSeg3Progress(p3);

    let activePath: SVGPathElement | null = null;
    let activeLen = 0;
    let activeProgress = 0;

    if (clamped <= 0.33) {
      activePath = path1Ref.current;
      activeLen = len1;
      activeProgress = p1;
    } else if (clamped <= 0.66) {
      activePath = path2Ref.current;
      activeLen = len2;
      activeProgress = p2;
    } else {
      activePath = path3Ref.current;
      activeLen = len3;
      activeProgress = p3;
    }

    if (activePath && activeLen > 0) {
      const dist = activeProgress * activeLen;
      const pt = activePath.getPointAtLength(dist);
      const angle = calcAngle(activePath, dist, activeLen);

      setPlaneState({
        x: pt.x,
        y: pt.y,
        angle,
        visible: true,
      });
    }
  });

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

  const practicalLearningCards = [
    {
      num: '01',
      title: 'Fire and Safety Lab',
      desc: 'Training in a fully equipped lab with firefighting tools, personal protective equipment (PPE) and rescue gear.',
      tag: 'SCBA & PPE Gear Trial',
      img: labImg,
      imgPos: 'object-[center_25%]',
    },
    {
      num: '02',
      title: 'Fire Drills and CPR Training',
      desc: 'Regular practice in fire drills and CPR.',
      tag: 'Certified Life Support',
      img: fireTrainingImg,
      imgPos: 'object-[center_20%]',
    },
    {
      num: '03',
      title: 'Dubai Alumni Meet',
      desc: 'Alumni meet connecting students with graduates working in the Gulf.',
      tag: 'Gulf Career Linkages',
      img: asetGraduationImg,
      imgPos: 'object-[center_20%]',
    },
    {
      num: '04',
      title: 'Industrial Visits and Food Safety Events',
      desc: 'Visits to Global Infocity, SRF, Hatsun Agro, Welspun and APPL Industries, along with college food safety events.',
      tag: 'Active Plant Audits',
      img: safetyTeam,
      imgPos: 'object-[center_20%]',
    },
  ];

  const admissionProcessSteps = [
    {
      step: 'Step 01',
      milestone: 'Milestone 01',
      title: 'Eligibility check',
      details:
        'Submit 12th marksheets for B.Sc., degree certificate for M.Sc. or MBA, or 10th marksheets for diploma programmes.',
      icon: FileCheck2,
      cardRef: card1Ref,
      hasExitRight: true,
      hasExitLeft: false,
      hasEntranceTop: false,
    },
    {
      step: 'Step 02',
      milestone: 'Milestone 02',
      title: 'Course guidance',
      details:
        'Get guidance on courses, fee details and the safety programme that suits you.',
      icon: Compass,
      cardRef: card2Ref,
      hasExitRight: false,
      hasExitLeft: true,
      hasEntranceTop: true,
    },
    {
      step: 'Step 03',
      milestone: 'Milestone 03',
      title: 'Personal counselling',
      details:
        'One-on-one session with the Industrial Safety Head.',
      icon: Users,
      cardRef: card3Ref,
      hasExitRight: true,
      hasExitLeft: false,
      hasEntranceTop: true,
    },
    {
      step: 'Step 04',
      milestone: 'Milestone 04',
      title: 'Enrollment',
      details:
        'Secure a seat for 2026–2027. The webpage states that seats per batch are limited.',
      icon: GraduationCap,
      cardRef: card4Ref,
      hasExitRight: false,
      hasExitLeft: false,
      hasEntranceTop: true,
    },
  ];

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
    <div className="fs-page selection:bg-red-800 selection:text-white">
      {/* 1. HERO BANNER SECTION */}
      <section id="fire-safety" className="fs-hero">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="fs-hero-video object-[72%_center] sm:object-[68%_center]"
        >
          <source src={fireEngineVideo} type="video/mp4" />
        </video>

        <div aria-hidden="true" className="fs-hero-shade-left" />
        <div aria-hidden="true" className="fs-hero-shade-bottom" />
        <div aria-hidden="true" className="fs-hero-shade-scrim" />

        <div className="fs-hero-inner">
          <div className="fs-hero-container">
            <div className="fs-hero-content">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-400 mb-4"
              >
                <span>Admissions: 2026–2027 | Department of Industrial Safety</span>
              </motion.p>

              <h1 className="fs-hero-title">
                <BoomText text={lineOne} reduce={reduce} startDelay={0.12} />
                <span className="mt-1 block sm:mt-2">
                  <BoomText
                    text={lineTwo}
                    reduce={reduce}
                    accent
                    startDelay={0.12 + (lineOne.length + 1) * BOOM.stagger}
                  />
                </span>
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.95 }}
                className="fs-hero-subtitle text-base sm:text-lg text-stone-200/90 max-w-2xl font-sans leading-relaxed"
              >
                ASET is a fire and safety institute in Chennai and Coimbatore offering career-focused Fire and Safety programmes in Tamil Nadu.
                The webpage lists B.Sc. and M.Sc. programmes, an MBA in Environment &amp; Industrial Safety, diploma courses, and professional
                certifications including NEBOSH, IOSH and HABC. Admissions for 2026–2027 are stated to be open.
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.12 }}
                className="fs-hero-actions"
              >
                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="fs-btn-primary"
                >
                  Apply 2026–2027
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href="#courses-offered"
                  className="fs-btn-glass"
                >
                  View Courses
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COLLEGE HIGHLIGHTS / NUMBER SECTION (Matching Home KeyMetricsBar) */}
      <section className="relative z-20 -mt-12 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 rounded-2xl sm:rounded-3xl lg:rounded-[28px] bg-white border border-stone-200 shadow-xl shadow-stone-900/10">
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-[28px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Users,
                  title: 'Safety Officers',
                  from: 1000,
                  to: 6000,
                  duration: 2.2,
                  suffix: '+',
                  desc: 'Safety officers in India and abroad',
                },
                {
                  icon: Compass,
                  title: 'Different Countries',
                  from: 1,
                  to: 20,
                  duration: 1.8,
                  suffix: '+',
                  desc: 'Global alumni network across countries',
                },
                {
                  icon: Building2,
                  title: 'Different Industries',
                  from: 10,
                  to: 80,
                  duration: 2,
                  suffix: '+',
                  desc: 'Safety professionals placed across sectors',
                },
                {
                  icon: GraduationCap,
                  title: 'Placement Achieved',
                  from: 10,
                  to: 100,
                  duration: 2.2,
                  suffix: '%',
                  desc: 'Placement achieved (as stated on the webpage)',
                },
              ].map((m, idx, arr) => {
                const Icon = m.icon;
                const isLast = idx === arr.length - 1;
                const isLeftCol = idx % 2 === 0;

                return (
                  <article
                    key={m.title}
                    className={[
                      'flex h-full min-h-0 flex-col gap-3 sm:gap-3.5',
                      'px-5 py-5 xs:px-6 xs:py-6 sm:p-7 lg:px-8 lg:py-9',
                      !isLast ? 'border-b border-stone-200' : '',
                      'sm:border-b-0',
                      idx < 2 ? 'sm:border-b sm:border-stone-200' : '',
                      isLeftCol ? 'sm:border-r sm:border-stone-200' : '',
                      'lg:border-b-0',
                      !isLast ? 'lg:border-r lg:border-stone-200' : 'lg:border-r-0',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className="flex min-h-[2.75rem] items-start gap-2.5">
                      <div
                        aria-hidden="true"
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700"
                      >
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </div>
                      <h3 className="pt-1 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.12em] text-stone-700 leading-[1.35]">
                        {m.title}
                      </h3>
                    </div>

                    <div className="flex min-h-[3.25rem] sm:min-h-[3.5rem] items-end">
                      <AnimatedCounter
                        from={m.from}
                        to={m.to}
                        duration={m.duration}
                        suffix={m.suffix}
                        suffixColor="text-orange-600"
                        reduce={reduce}
                      />
                    </div>

                    <p className="mt-auto m-0 text-xs sm:text-[13px] text-stone-600 leading-relaxed font-normal text-pretty">
                      {m.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. "WHY CHOOSE ASET" BENTO GRID */}
      <section id="why-choose-us" className="py-12 sm:py-16 lg:py-20 bg-[#faf8f5]">
        <div className="fs-section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  WHY CHOOSE ASET
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Senior advice, from the <span className="text-gradient-title font-medium">very first meeting.</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="fs-bento-grid">
            <div className="fs-bento-card-tall group">
              <img
                src={student}
                alt="Fire Safety drill trainee with senior advisor"
                className="absolute inset-0 w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent"
              />

              <div className="relative z-10 text-white">
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold tracking-tight text-white mb-4 leading-snug">
                  One student, <span className="text-gradient-title font-medium">one senior advisor.</span>
                </h3>
                <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-sm text-stone-200 font-sans font-medium">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>A senior advisor from day one</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div className="flex flex-col gap-5 sm:gap-6 justify-between">
                <div className="fs-bento-card-white">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                      ALUMNI
                    </span>
                    <div className="my-2">
                      <span
                        style={{ fontFamily: 'var(--font-body)', fontWeight: 800 }}
                        className="fs-bento-stat-num tracking-tight leading-none tabular-nums"
                      >
                        <span className="text-gradient-title">6000+</span>
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    The college states that its alumni work across India and abroad.
                  </p>
                </div>

                <div className="fs-bento-card-white">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                      INDUSTRIAL VISITS
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-stone-900 tracking-tight leading-snug">
                        Workplace Safety
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    Visits include Global Infocity, SRF and Hatsun Agro, where students observe workplace safety practices, hazard control and emergency preparedness.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 sm:gap-6 justify-between">
                <div className="fs-bento-card-red">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-red-100">
                      PLACEMENT SUPPORT
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-white tracking-tight leading-snug">
                        Pre-Completion
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-red-100/90 leading-relaxed font-sans">
                    The webpage says many students are placed before course completion. Recruiters named include NTC, Zoho, SPR City, Casa Grande and Coca-Cola.
                  </p>
                </div>

                <div className="fs-bento-card-orange">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-100">
                      GLOBAL ALUMNI NETWORK
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-white tracking-tight leading-snug">
                        Dubai &amp; Singapore
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-orange-100/90 leading-relaxed font-sans">
                    Alumni are mentioned as working in Dubai, Singapore and other countries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIAL SAFETY COURSES OFFERED */}
      <section id="courses-offered" className="py-12 sm:py-16 lg:py-20 bg-white border-t border-stone-200/90">
        <div className="fs-section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 mb-8 sm:mb-12 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  PROGRAMMES OFFERED
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Industrial Safety Courses <span className="text-gradient-title font-medium">Offered</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="fs-table-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="fs-table-header">
                    <th scope="col" className="py-4 px-6 sm:px-8">Course</th>
                    <th scope="col" className="py-4 px-6 sm:px-8 w-44 sm:w-56 whitespace-nowrap">Duration</th>
                    <th scope="col" className="py-4 px-6 sm:px-8">Eligibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 text-xs sm:text-sm">
                  {COURSES_DATA.map((course) => (
                    <tr
                      key={course.id}
                      className="fs-table-row group cursor-pointer"
                    >
                      <td className="py-4 sm:py-5 px-6 sm:px-8 font-medium text-stone-900 group-hover:text-white transition-colors duration-200">
                        <div className="flex flex-col gap-1">
                          <span className="font-serif text-sm sm:text-base text-stone-900 group-hover:text-white transition-colors leading-snug">
                            {course.name}
                          </span>
                          <span className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-stone-900 group-hover:text-red-100 font-bold transition-colors">
                            {course.category === 'ug'
                              ? 'Undergraduate Degree'
                              : course.category === 'pg'
                                ? 'Postgraduate Programme'
                                : course.category === 'diploma'
                                  ? 'Polytechnic Diploma'
                                  : 'Global Certification'}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 sm:py-5 px-6 sm:px-8 whitespace-nowrap">
                        <span className="fs-duration-pill group-hover:bg-white group-hover:text-[#dc2626] group-hover:border-white transition-all duration-200">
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

      {/* 5. PRACTICAL LEARNING - BEYOND THE CLASSROOM */}
      <section className="fs-whatwedo-section border-t border-stone-200/90">
        <div className="fs-section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  HANDS-ON PEDAGOGY
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Practical Learning – <span className="text-gradient-title font-medium">Beyond the Classroom</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="fs-whatwedo-grid">
            {practicalLearningCards.map((card, idx) => (
              <div
                key={idx}
                className="fs-vertical-card group"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className={`fs-vertical-card-img ${card.imgPos}`}
                />
                <div
                  aria-hidden="true"
                  className="fs-vertical-card-overlay"
                />

                <div className="relative z-10">
                  <span className="fs-vertical-badge">
                    {card.num}
                  </span>
                </div>

                <div className="relative z-10 text-white flex flex-col justify-end">
                  <div className="min-h-[3.75rem] sm:min-h-[4.25rem] flex items-start mb-2">
                    <h3 className="fs-vertical-card-title">
                      {card.title}
                    </h3>
                  </div>

                  <div className="min-h-[4.25rem] sm:min-h-[4.75rem] flex items-start mb-3">
                    <p className="fs-vertical-card-desc">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/15 flex items-center">
                    <span className="text-[0.72rem] font-mono uppercase tracking-wider text-orange-400 font-semibold block truncate">
                      {card.tag}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CAREER ROLES & RECRUITING PARTNERS */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-stone-200/90">
        <div className="fs-section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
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
                  High-Demand Safety <span className="text-gradient-title font-medium">Designations</span>
                </ScrollHeading>
                <ScrollParagraph
                  delay={0.22}
                  className="text-sm sm:text-base text-stone-600 font-sans leading-relaxed pt-1"
                >
                  Graduates from ASET assume crucial safety and compliance roles across oil &amp; gas refineries, maritime docks, multinational IT parks, and heavy infrastructure projects.
                </ScrollParagraph>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Safety Officer',
                  'Fire Safety Officer',
                  'Safety Engineer',
                  'Industrial Hygienist',
                  'Risk Assessment & HAZOP',
                  'Emergency Response Manager',
                  'Occupational Health Manager',
                  'Safety & Lead Auditor',
                  'Construction Site Safety',
                  'EHS Executive',
                ].map((role, idx) => (
                  <div
                    key={idx}
                    className="fs-role-pill group"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#dc2626] group-hover:text-white transition-all duration-300 group-hover:scale-110 shrink-0" />
                    <span className="transition-colors duration-300 group-hover:text-white">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl border border-stone-200/90 p-8 sm:p-10 flex flex-col justify-between gap-8 h-full">
              <div>
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600 block mb-2">
                  TOP CAMPUS RECRUITERS
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900 tracking-tight leading-tight mb-3">
                  Pre-Completion <span className="text-gradient-title font-medium">Placements</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  The webpage affirms that many cadets secure employment before course completion. Major participating recruitment partners include:
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="fs-logo-card">
                  <img src={logoSprCity} alt="SPR City" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="fs-logo-card">
                  <img src={fsLogoZoho} alt="Zoho" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="fs-logo-card">
                  <img src={lgLogoNtc} alt="NTC Logistics" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="fs-logo-card">
                  <img src={fsLogoCasagrand} alt="Casa Grande" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="fs-logo-card">
                  <img src={fsLogoTenneco} alt="Tenneco Clean Air" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="fs-logo-card">
                  <img src={fsLogoDlf} alt="DLF" className="max-h-7 w-auto object-contain" />
                </div>
              </div>

              <div className="pt-6 border-t border-stone-200">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-500 block mb-3">
                  SAFETY PARTNERS &amp; MOUS
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    'Health Sciences University',
                    'Multimedia University',
                    'SaveFast Training Academy',
                  ].map((partner, pIdx) => (
                    <span
                      key={pIdx}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-stone-300 text-xs font-semibold text-stone-800 transition-all duration-300 hover:scale-105 hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] hover:shadow-md hover:shadow-red-500/25 cursor-pointer"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STUDENT SUCCESS STORIES */}
      <section
        id="testimonials"
        className="relative w-full py-12 sm:py-16 lg:py-20 bg-[#faf8f5] text-stone-900 font-serif font-semibold overflow-hidden border-t border-b border-stone-200/90 select-none"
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
                  ALUMNI TESTIMONIALS &amp; CAREER PLACEMENTS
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

          <div className="relative rounded-[2rem] sm:rounded-[2.6rem] bg-[#141416] border border-stone-800/80 p-3.5 sm:p-5 lg:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.32)] overflow-hidden">
            <div className="flex flex-col md:flex-row items-stretch md:min-h-[440px] lg:min-h-[470px] xl:min-h-[500px] gap-4 sm:gap-5 lg:gap-6">
              <div className="w-full md:w-[310px] lg:w-[370px] xl:w-[410px] shrink-0 relative rounded-[1.6rem] sm:rounded-[2rem] overflow-hidden bg-stone-900 aspect-[4/5] xs:aspect-[4/5] sm:aspect-[16/11] md:aspect-auto md:h-auto min-h-[300px] xs:min-h-[350px] md:min-h-0 shadow-inner group">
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

              <div className="flex-1 relative rounded-[1.6rem] sm:rounded-[2rem] bg-[#18181b] border border-white/5 p-5 sm:p-7 lg:p-9 xl:p-10 flex flex-col justify-between text-white overflow-hidden">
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
                        <div className="text-sm sm:text-base font-extrabold text-white tracking-tight">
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
                    <span className="font-sans text-xs sm:text-sm font-bold text-stone-400 tracking-wider tabular-nums">
                      <span className="text-white text-sm sm:text-base font-extrabold">
                        {String(currentTestimonialIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-stone-600 mx-1">/</span>
                      <span>{String(TESTIMONIALS.length).padStart(2, '0')}</span>
                    </span>

                    <div className="w-16 sm:w-28 h-1.5 rounded-full bg-white/10 overflow-hidden hidden xs:block">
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
                className="relative w-full max-w-4xl bg-[#141416] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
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

      {/* 9. ADMISSION PROCESS 2026–2027 */}
      <section
        ref={admissionSectionRef}
        id="how-it-works"
        className="relative w-full overflow-hidden bg-[#faf8f5] text-stone-900 py-12 sm:py-16 lg:py-20 select-none border-t border-b border-stone-200/90"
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
            fill="url(#fsLightWaveGrad)"
          />
          <defs>
            <radialGradient id="fsLightWaveGrad" cx="50%" cy="50%" r="60%">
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
              2026–2027 Session
            </span>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20 space-y-3">
            <ScrollEyebrow delay={0.04} className="flex items-center justify-center">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                ADMISSION WORKFLOW &amp; ENROLMENT STAGES
              </span>
            </ScrollEyebrow>

            <ScrollHeading delay={0.12} className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight">
              Your Step-by-Step Pathway to{' '}
              <span className="text-gradient-title font-medium">
                Admission Process – 2026–2027
              </span>
            </ScrollHeading>

            <ScrollParagraph delay={0.2} className="text-sm sm:text-base text-stone-600 leading-relaxed font-sans max-w-2xl mx-auto">
              From eligibility verification to official enrollment confirmation, our streamlined admission journey ensures personal academic mentorship and career-aligned guidance every step of the way.
            </ScrollParagraph>

            <ScrollAction delay={0.28} className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-sans text-stone-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Academically Supported by Alagappa University</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Scholarships up to 100% Available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Direct Fireground Lab &amp; Site Industrial Guidance</span>
              </div>
            </ScrollAction>
          </div>

          <div className="relative" ref={admissionTimelineRef}>
            <div
              aria-hidden="true"
              className="md:hidden absolute left-4 sm:left-6 -translate-x-1/2 top-4 bottom-8 w-[3px] pointer-events-none z-10"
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

            <div
              aria-hidden="true"
              className="md:hidden absolute left-4 sm:left-6 -translate-x-1/2 top-4 bottom-8 w-0 pointer-events-none z-30 overflow-visible flex justify-center"
            >
              <motion.div
                style={{
                  top: mobileTruckTop,
                  willChange: 'top',
                }}
                className="absolute left-0 -translate-x-1/2 -translate-y-2 pointer-events-none select-none flex flex-col items-center overflow-visible"
              >
                <div className="relative select-none pointer-events-none overflow-visible flex items-center justify-center w-6 sm:w-7 h-auto">
                  <div className="absolute top-[32%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444] z-10 flex items-center justify-center pointer-events-none">
                    <span className="w-1 h-1 rounded-full bg-white shadow-[0_0_4px_#ffffff] animate-ping" />
                  </div>
                  <img
                    src={fireTruckIcon}
                    alt="Fire Truck"
                    className="w-6 sm:w-7 h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_4px_10px_rgba(220,38,38,0.45)]"
                  />
                </div>
              </motion.div>
            </div>

            <svg
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
            >
              <defs>
                <marker
                  id="arrow-guide"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="#a8a29e" />
                </marker>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626" />
                </marker>
              </defs>

              {path1D && (
                <>
                  <path
                    d={path1D}
                    fill="none"
                    stroke="#d6d3d1"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                    markerEnd="url(#arrow-guide)"
                  />
                  <path
                    ref={path1Ref}
                    d={path1D}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={len1 || 1000}
                    strokeDashoffset={(1 - seg1Progress) * (len1 || 1000)}
                    markerEnd={seg1Progress > 0.96 ? 'url(#arrow-active)' : undefined}
                  />
                </>
              )}

              {path2D && (
                <>
                  <path
                    d={path2D}
                    fill="none"
                    stroke="#d6d3d1"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                    markerEnd="url(#arrow-guide)"
                  />
                  <path
                    ref={path2Ref}
                    d={path2D}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={len2 || 1000}
                    strokeDashoffset={(1 - seg2Progress) * (len2 || 1000)}
                    markerEnd={seg2Progress > 0.96 ? 'url(#arrow-active)' : undefined}
                  />
                </>
              )}

              {path3D && (
                <>
                  <path
                    d={path3D}
                    fill="none"
                    stroke="#d6d3d1"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                    markerEnd="url(#arrow-guide)"
                  />
                  <path
                    ref={path3Ref}
                    d={path3D}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={len3 || 1000}
                    strokeDashoffset={(1 - seg3Progress) * (len3 || 1000)}
                    markerEnd={seg3Progress > 0.96 ? 'url(#arrow-active)' : undefined}
                  />
                </>
              )}
            </svg>

            {planeState.visible && (
              <div
                style={{
                  position: 'absolute',
                  left: `${planeState.x}px`,
                  top: `${planeState.y}px`,
                  transform: `translate(-50%, -50%) rotate(${planeState.angle}deg)`,
                  willChange: 'transform, left, top',
                  transition: 'transform 0.04s linear',
                }}
                className="hidden md:flex pointer-events-none z-30 select-none overflow-visible items-center justify-center"
              >
                <div className="relative select-none pointer-events-none overflow-visible flex items-center justify-center w-6 sm:w-7 md:w-8 h-auto">
                  <div className="absolute top-[32%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444] z-10 flex items-center justify-center pointer-events-none">
                    <span className="w-1 h-1 rounded-full bg-white shadow-[0_0_4px_#ffffff] animate-ping" />
                  </div>

                  <img
                    src={fireTruckIcon}
                    alt="Fire Truck"
                    className="w-6 sm:w-7 md:w-8 h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_4px_10px_rgba(220,38,38,0.45)]"
                  />
                </div>
              </div>
            )}

            <div className="space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-14">
              {admissionProcessSteps.map((step, idx) => {
                const Icon = step.icon;
                const isEven = idx % 2 === 0;
                const isCurrent = idx === activeAdmissionStep;
                const isPassed = idx < activeAdmissionStep;

                return (
                  <div
                    key={step.step}
                    ref={step.cardRef}
                    className={`w-full md:w-[48%] lg:w-[46%] max-w-[540px] pl-10 sm:pl-12 md:pl-0 relative group ${
                      isEven ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="md:hidden absolute left-4 sm:left-6 -translate-x-1/2 top-6 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCurrent
                            ? 'bg-white border-2 border-red-600 text-red-600 shadow-md shadow-red-600/30 scale-110'
                            : isPassed
                              ? 'bg-red-50 border-2 border-red-600 text-red-700 shadow-xs'
                              : 'bg-white border-2 border-stone-300/90 text-stone-400 shadow-xs'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform" />
                      </div>
                    </div>

                    {step.hasEntranceTop && (
                      <div
                        className="hidden md:flex absolute -top-3.5 left-1/2 -translate-x-1/2 items-center justify-center pointer-events-none z-20"
                      >
                        <div className="w-5 h-5 rounded-full bg-white border border-stone-200 shadow-xs flex items-center justify-center text-red-600">
                          <ChevronDown className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      </div>
                    )}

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
                            className={`font-serif font-black text-lg sm:text-xl md:text-2xl tracking-tight whitespace-nowrap ${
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
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CAMPUS ADDRESSES & CONTACT DETAILS */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF9F5] border-t border-stone-200/90 relative overflow-hidden">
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
                  Campus Addresses
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Campus Addresses &amp;{' '}
                <span className="text-gradient-title font-medium">Contact Details</span>
              </ScrollHeading>
            </div>
          </div>

          <div
            ref={contactSectionRef}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-xl lg:max-w-none mx-auto relative"
          >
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

            <motion.div
              style={
                reduce
                  ? {}
                  : isDesktopContact
                    ? { x: contactGeneralX, scale: contactSideScale, opacity: contactSideOpacity }
                    : { y: contactGeneralY, scale: contactSideScale, opacity: contactSideOpacity }
              }
              className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-gradient-to-br from-[#a8161e] via-[#c21d27] to-[#8b1118] text-white shadow-xl shadow-red-950/20 ring-1 ring-red-400/30 flex flex-col justify-between relative z-10 overflow-hidden will-change-transform"
            >
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none"
              />

              <div className="relative z-10 space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200 flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Central Office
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
                    <span>91594 99973 / 74</span>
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
              </div>

              <div className="pt-8 relative z-10">
                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-sans font-bold text-xs sm:text-sm shadow-md transition-all group cursor-pointer"
                >
                  <span>Online Application Form</span>
                  <span className="w-7 h-7 rounded-full bg-[#a8161e] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-stone-200/90">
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
              Straightforward answers to the questions candidates and parents ask about our Fire and Safety degree, diploma, and placement offerings.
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
                      ? 'bg-gradient-to-br from-[#a8161e] via-[#c21d27] to-[#8b1118] text-white border-red-600 shadow-xl shadow-red-950/25 ring-1 ring-red-400/30'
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
                            ? 'bg-white text-[#a8161e] shadow-sm rotate-180'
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
