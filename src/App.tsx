import React, { useState, useEffect } from 'react';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { AsetHeroBanner } from './components/AsetHeroBanner';
import { SmoothSection } from './components/SmoothSection';
import { KeyMetricsBar } from './components/KeyMetricsBar';
import { StudentSpotlightSection } from './components/StudentSpotlightSection';
import { WhatWeStandForSection } from './components/WhatWeStandForSection';
import { InstitutionalGradeSection } from './components/InstitutionalGradeSection';
import { OurDifferenceSection } from './components/OurDifferenceSection';
import { AdmissionsProcessSection } from './components/AdmissionsProcessSection';
import { DepartmentSection } from './components/DepartmentSection';
import { CampusLifeSection } from './components/CampusLifeSection';
import { LifeAtAsetSection } from './components/LifeAtAsetSection';
import { SponsorsSection } from './components/SponsorsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProgrammeDisclaimer } from './components/ProgrammeDisclaimer';
import { CurriculumModal } from './components/CurriculumModal';
import { VirtualTourModal } from './components/VirtualTourModal';
import { ExaminationCellModal } from './components/ExaminationCellModal';
import { AboutOverviewPage } from './components/AboutOverviewPage';
import { CampusOverviewPage } from './components/CampusOverviewPage';
import { CampusLifeOverviewPage } from './components/CampusLifeOverviewPage';
import { AdmissionOverviewPage } from './components/AdmissionOverviewPage';
import { RequirementOverviewPage } from './components/RequirementOverviewPage';
import { FeePaymentOverviewPage } from './components/FeePaymentOverviewPage';
import { ApplyOnlineOverviewPage } from './components/ApplyOnlineOverviewPage';
import { ExaminationCellOverviewPage } from './components/ExaminationCellOverviewPage';
import { ContactOverviewPage } from './components/ContactOverviewPage';
import { PlacementOverviewPage } from './components/PlacementOverviewPage';
import { FireSafety } from './components/FireSafety';
import { Logistics } from './components/Logistics';
import { Aviation } from './components/Aviation';
import { Department } from './types/university';

export default function App() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sections = Array.from(document.querySelectorAll('section'));
    const titles = Array.from(document.querySelectorAll('h1, h2, h3'));

    sections.forEach((el) => el.classList.add('scroll-animate-section'));
    titles.forEach((el) => el.classList.add('scroll-animate-title'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    [...sections, ...titles].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });

  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'campuses' | 'life' | 'admissions' | 'requirements' | 'fee-payment' | 'apply-online' | 'examination-cell' | 'contact' | 'placements' | 'fire-safety' | 'logistics-shipping' | 'aviation'>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      if (path === '/logistics-shipping' || path === '/logistics' || hash.startsWith('#logistics-shipping')) {
        return 'logistics-shipping';
      }
      if (path === '/aviation' || hash.startsWith('#aviation')) {
        return 'aviation';
      }
      if (path === '/fire-safety' || path === '/fire-and-safety' || hash.startsWith('#fire-safety')) {
        return 'fire-safety';
      }
      if (
        hash.startsWith('#placement') ||
        hash.startsWith('#/placement') ||
        hash.startsWith('#placements') ||
        hash.startsWith('#/placements') ||
        hash.startsWith('#placement-cell') ||
        hash.startsWith('#our-placement-cell') ||
        hash.startsWith('#placement-overview') ||
        path === '/placement' ||
        path.startsWith('/placement') ||
        path === '/placements' ||
        path.startsWith('/placements') ||
        path === '/about/placement' ||
        path.startsWith('/about/placement')
      ) {
        return 'placements';
      }
      if (
        hash.startsWith('#placement') ||
        hash.startsWith('#/placement') ||
        hash.startsWith('#placements') ||
        hash.startsWith('#/placements') ||
        hash.startsWith('#placement-cell') ||
        hash.startsWith('#our-placement-cell') ||
        hash.startsWith('#placement-overview') ||
        path === '/placement' ||
        path.startsWith('/placement') ||
        path === '/placements' ||
        path.startsWith('/placements') ||
        path === '/about/placement' ||
        path.startsWith('/about/placement')
      ) {
        setCurrentPage('placements');
        if (
          hash &&
          hash !== '#placement' &&
          hash !== '#placements' &&
          hash !== '#placement-overview' &&
          hash !== '#placement-cell'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#contact') ||
        hash.startsWith('#/contact') ||
        path === '/contact' ||
        path.startsWith('/contact')
      ) {
        return 'contact';
      }
      if (
        hash.startsWith('#examination-cell') ||
        hash.startsWith('#/examination-cell') ||
        hash.startsWith('#exam-cell') ||
        hash.startsWith('#exam') ||
        path === '/examination-cell' ||
        path.startsWith('/examination-cell')
      ) {
        return 'examination-cell';
      }
      if (
        hash.startsWith('#apply-online') ||
        hash.startsWith('#/apply-online') ||
        hash.startsWith('#online-application') ||
        hash.startsWith('#/online-application') ||
        hash.startsWith('#apply') ||
        path === '/apply-online' ||
        path.startsWith('/apply-online') ||
        path === '/online-application' ||
        path.startsWith('/online-application') ||
        path === '/admission/apply' ||
        path.startsWith('/admission/apply')
      ) {
        return 'apply-online';
      }
      if (
        hash.startsWith('#fee-payment') ||
        hash.startsWith('#/fee-payment') ||
        hash.startsWith('#mode-of-fee-payment') ||
        hash.startsWith('#payment-overview') ||
        path === '/fee-payment' ||
        path.startsWith('/fee-payment') ||
        path === '/admission/fee-payment' ||
        path.startsWith('/admission/fee-payment')
      ) {
        return 'fee-payment';
      }
      if (
        hash.startsWith('#requirements') ||
        hash.startsWith('#/requirements') ||
        hash.startsWith('#requirement') ||
        hash.startsWith('#/requirement') ||
        hash.startsWith('#admission/requirements') ||
        hash.startsWith('#/admission/requirements') ||
        path === '/requirements' ||
        path.startsWith('/requirements') ||
        path === '/admission/requirements' ||
        path.startsWith('/admission/requirements')
      ) {
        return 'requirements';
      }
      if (
        hash.startsWith('#admission') ||
        hash.startsWith('#/admission') ||
        hash.startsWith('#admissions') ||
        hash.startsWith('#/admissions') ||
        hash.startsWith('#documents-required') ||
        hash.startsWith('#online-application') ||
        hash.startsWith('#courses-offered') ||
        path === '/admission' ||
        path.startsWith('/admission') ||
        path === '/admissions' ||
        path.startsWith('/admissions')
      ) {
        return 'admissions';
      }
      if (
        hash.startsWith('#life') ||
        hash.startsWith('#/life') ||
        hash.startsWith('#campus-life') ||
        hash.startsWith('#life-at-aset') ||
        hash.startsWith('#gallery') ||
        hash.startsWith('#campus-routine') ||
        hash.startsWith('#day-one') ||
        path === '/campus-life' ||
        path.startsWith('/campus-life') ||
        path === '/life'
      ) {
        return 'life';
      }
      if (
        hash.startsWith('#campuses') ||
        hash.startsWith('#/campuses') ||
        hash.startsWith('#campus') ||
        path === '/campuses' ||
        path.startsWith('/campuses')
      ) {
        return 'campuses';
      }
      if (
        hash.startsWith('#about') ||
        hash.startsWith('#/about') ||
        hash.startsWith('#journal') ||
        hash.startsWith('#iqac') ||
        path === '/about' ||
        path.startsWith('/about')
      ) {
        return 'about';
      }
    }
    return 'home';
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [isVirtualTourOpen, setIsVirtualTourOpen] = useState(false);
  const [isExamCellOpen, setIsExamCellOpen] = useState(false);
  const [inquiryDepartment, setInquiryDepartment] = useState<string>('');

  // Routing listener for hash and pathname
  useEffect(() => {
    const handleRouteChange = () => {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();

      if (path === '/logistics-shipping' || path === '/logistics' || hash.startsWith('#logistics-shipping')) {
        setCurrentPage('logistics-shipping');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      if (path === '/aviation' || hash.startsWith('#aviation')) {
        setCurrentPage('aviation');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      if (path === '/fire-safety' || path === '/fire-and-safety' || hash.startsWith('#fire-safety')) {
        setCurrentPage('fire-safety');
      } else if (
        hash.startsWith('#placement') ||
        hash.startsWith('#/placement') ||
        hash.startsWith('#placements') ||
        hash.startsWith('#/placements') ||
        hash.startsWith('#placement-cell') ||
        hash.startsWith('#our-placement-cell') ||
        hash.startsWith('#placement-overview') ||
        path === '/placement' ||
        path.startsWith('/placement') ||
        path === '/placements' ||
        path.startsWith('/placements') ||
        path === '/about/placement' ||
        path.startsWith('/about/placement')
      ) {
        setCurrentPage('placements');
        if (
          hash &&
          hash !== '#placement' &&
          hash !== '#placements' &&
          hash !== '#placement-overview' &&
          hash !== '#placement-cell'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#contact') ||
        hash.startsWith('#/contact') ||
        path === '/contact' ||
        path.startsWith('/contact')
      ) {
        setCurrentPage('contact');
        if (
          hash &&
          hash !== '#contact' &&
          hash !== '#/contact' &&
          hash !== '#contact-overview'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#examination-cell') ||
        hash.startsWith('#/examination-cell') ||
        hash.startsWith('#exam-cell') ||
        hash.startsWith('#exam') ||
        path === '/examination-cell' ||
        path.startsWith('/examination-cell')
      ) {
        setCurrentPage('examination-cell');
        if (
          hash &&
          hash !== '#examination-cell' &&
          hash !== '#/examination-cell' &&
          hash !== '#exam-cell' &&
          hash !== '#exam'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#apply-online') ||
        hash.startsWith('#/apply-online') ||
        hash.startsWith('#online-application') ||
        hash.startsWith('#/online-application') ||
        hash.startsWith('#apply') ||
        path === '/apply-online' ||
        path.startsWith('/apply-online') ||
        path === '/online-application' ||
        path.startsWith('/online-application') ||
        path === '/admission/apply' ||
        path.startsWith('/admission/apply')
      ) {
        setCurrentPage('apply-online');
        if (
          hash &&
          hash !== '#apply-online' &&
          hash !== '#/apply-online' &&
          hash !== '#online-application' &&
          hash !== '#apply'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#fee-payment') ||
        hash.startsWith('#/fee-payment') ||
        hash.startsWith('#mode-of-fee-payment') ||
        hash.startsWith('#payment-overview') ||
        path === '/fee-payment' ||
        path.startsWith('/fee-payment') ||
        path === '/admission/fee-payment' ||
        path.startsWith('/admission/fee-payment')
      ) {
        setCurrentPage('fee-payment');
        if (
          hash &&
          hash !== '#fee-payment' &&
          hash !== '#/fee-payment' &&
          hash !== '#mode-of-fee-payment' &&
          hash !== '#payment-overview'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#requirements') ||
        hash.startsWith('#/requirements') ||
        hash.startsWith('#requirement') ||
        hash.startsWith('#/requirement') ||
        hash.startsWith('#admission/requirements') ||
        hash.startsWith('#/admission/requirements') ||
        path === '/requirements' ||
        path.startsWith('/requirements') ||
        path === '/admission/requirements' ||
        path.startsWith('/admission/requirements')
      ) {
        setCurrentPage('requirements');
        if (
          hash &&
          hash !== '#requirements' &&
          hash !== '#requirements-overview' &&
          hash !== '#requirement' &&
          hash !== '#/requirements'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#admission') ||
        hash.startsWith('#/admission') ||
        hash.startsWith('#admissions') ||
        hash.startsWith('#/admissions') ||
        hash.startsWith('#documents-required') ||
        hash.startsWith('#fee-payment') ||
        hash.startsWith('#online-application') ||
        hash.startsWith('#courses-offered') ||
        path === '/admission' ||
        path.startsWith('/admission') ||
        path === '/admissions' ||
        path.startsWith('/admissions')
      ) {
        setCurrentPage('admissions');
        if (
          hash &&
          hash !== '#admission' &&
          hash !== '#admissions' &&
          hash !== '#admission-overview' &&
          hash !== '#/admission' &&
          hash !== '#/admissions'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#life') ||
        hash.startsWith('#/life') ||
        hash.startsWith('#campus-life') ||
        hash.startsWith('#life-at-aset') ||
        hash.startsWith('#gallery') ||
        hash.startsWith('#campus-routine') ||
        hash.startsWith('#day-one') ||
        path === '/campus-life' ||
        path.startsWith('/campus-life') ||
        path === '/life'
      ) {
        setCurrentPage('life');
        if (
          hash &&
          hash !== '#life' &&
          hash !== '#life-overview' &&
          hash !== '#campus-life' &&
          hash !== '#life-at-aset'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#campuses') ||
        hash.startsWith('#/campuses') ||
        hash.startsWith('#campus') ||
        path === '/campuses' ||
        path.startsWith('/campuses')
      ) {
        setCurrentPage('campuses');
        if (
          hash &&
          hash !== '#campuses' &&
          hash !== '#campuses-overview' &&
          hash !== '#campus-overview' &&
          hash !== '#/campuses'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (
        hash.startsWith('#about') ||
        hash.startsWith('#/about') ||
        hash.startsWith('#journal') ||
        hash.startsWith('#iqac') ||
        path === '/about' ||
        path.startsWith('/about')
      ) {
        setCurrentPage('about');
        if (
          hash &&
          hash !== '#about' &&
          hash !== '#about-overview' &&
          hash !== '#/about'
        ) {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        setCurrentPage('home');
        if (hash && hash !== '#home') {
          setTimeout(() => {
            const targetEl = document.querySelector(hash);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        }
      }
    };

    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const handleNavigateToApplyOnline = (targetHash: string = '#apply-online') => {
    const isRoot = !targetHash || targetHash === '#apply-online' || targetHash === '#/apply-online' || targetHash === '#online-application' || targetHash === '#apply';
    window.history.pushState(null, '', isRoot ? '/apply-online' : `/apply-online${targetHash}`);
    setCurrentPage('apply-online');
    if (
      targetHash &&
      targetHash !== '#apply-online' &&
      targetHash !== '#/apply-online' &&
      targetHash !== '#online-application' &&
      targetHash !== '#apply'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToExamCell = (targetHash: string = '#examination-cell') => {
    const isRoot = !targetHash || targetHash === '#examination-cell' || targetHash === '#/examination-cell' || targetHash === '#exam-cell' || targetHash === '#exam';
    window.history.pushState(null, '', isRoot ? '/examination-cell' : `/examination-cell${targetHash}`);
    setCurrentPage('examination-cell');
    if (
      targetHash &&
      targetHash !== '#examination-cell' &&
      targetHash !== '#/examination-cell' &&
      targetHash !== '#exam-cell' &&
      targetHash !== '#exam'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToContact = (targetHash: string = '#contact') => {
    const isRoot = !targetHash || targetHash === '#contact' || targetHash === '#/contact';
    window.history.pushState(null, '', isRoot ? '/contact' : `/contact${targetHash}`);
    setCurrentPage('contact');
    if (
      targetHash &&
      targetHash !== '#contact' &&
      targetHash !== '#/contact' &&
      targetHash !== '#contact-overview'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToPlacements = (targetHash: string = '#placement-overview') => {
    const isRoot = !targetHash || targetHash === '#placement-overview' || targetHash === '#placements';
    window.history.pushState(null, '', isRoot ? '/placements' : `/placements${targetHash}`);
    setCurrentPage('placements');
    if (
      targetHash &&
      targetHash !== '#placement' &&
      targetHash !== '#placements' &&
      targetHash !== '#placement-overview' &&
      targetHash !== '#placement-cell'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToFeePayment = (targetHash: string = '#fee-payment') => {
    const isRoot = !targetHash || targetHash === '#fee-payment' || targetHash === '#/fee-payment';
    window.history.pushState(null, '', isRoot ? '/fee-payment' : `/fee-payment${targetHash}`);
    setCurrentPage('fee-payment');
    if (
      targetHash &&
      targetHash !== '#fee-payment' &&
      targetHash !== '#/fee-payment' &&
      targetHash !== '#mode-of-fee-payment' &&
      targetHash !== '#payment-overview'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToRequirements = (targetHash: string = '#requirements-overview') => {
    const isRoot = !targetHash || targetHash === '#requirements-overview' || targetHash === '#requirements';
    window.history.pushState(null, '', isRoot ? '/requirements' : `/requirements${targetHash}`);
    setCurrentPage('requirements');
    if (
      targetHash &&
      targetHash !== '#requirements' &&
      targetHash !== '#requirements-overview' &&
      targetHash !== '#requirement' &&
      targetHash !== '#/requirements'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToAdmissions = (targetHash: string = '#admission-overview') => {
    const isRoot = !targetHash || targetHash === '#admission-overview' || targetHash === '#admissions';
    window.history.pushState(null, '', isRoot ? '/admissions' : `/admissions${targetHash}`);
    setCurrentPage('admissions');
    if (
      targetHash &&
      targetHash !== '#admission' &&
      targetHash !== '#admissions' &&
      targetHash !== '#admission-overview'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToLife = (targetHash: string = '#life-overview') => {
    const isRoot = !targetHash || targetHash === '#life-overview' || targetHash === '#campus-life';
    window.history.pushState(null, '', isRoot ? '/campus-life' : `/campus-life${targetHash}`);
    setCurrentPage('life');
    if (
      targetHash &&
      targetHash !== '#life' &&
      targetHash !== '#life-overview' &&
      targetHash !== '#campus-life'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToCampuses = (targetHash: string = '#campuses-overview') => {
    const isRoot = !targetHash || targetHash === '#campuses-overview' || targetHash === '#campuses';
    window.history.pushState(null, '', isRoot ? '/campuses' : `/campuses${targetHash}`);
    setCurrentPage('campuses');
    if (
      targetHash &&
      targetHash !== '#campuses' &&
      targetHash !== '#campuses-overview' &&
      targetHash !== '#campus-overview'
    ) {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToAbout = (targetHash: string = '#about-overview') => {
    const isRoot = !targetHash || targetHash === '#about-overview' || targetHash === '#about';
    window.history.pushState(null, '', isRoot ? '/about' : `/about${targetHash}`);
    setCurrentPage('about');
    if (targetHash && targetHash !== '#about' && targetHash !== '#about-overview') {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToFireSafety = (targetHash: string = '#fire-safety') => {
    const isRoot = !targetHash || targetHash === '#fire-safety';
    window.history.pushState(null, '', isRoot ? '/fire-safety' : `/fire-safety${targetHash}`);
    setCurrentPage('fire-safety');
    if (targetHash && targetHash !== '#fire-safety') {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToLogistics = (targetHash: string = '#logistics-shipping') => {
    const isRoot = !targetHash || targetHash === '#logistics-shipping';
    window.history.pushState(null, '', isRoot ? '/logistics-shipping' : `/logistics-shipping${targetHash}`);
    setCurrentPage('logistics-shipping');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToAviation = (targetHash: string = '#aviation') => {
    const isRoot = !targetHash || targetHash === '#aviation';
    window.history.pushState(null, '', isRoot ? '/aviation' : `/aviation${targetHash}`);
    setCurrentPage('aviation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToHome = (targetHash: string = '#home') => {
    const isRoot = !targetHash || targetHash === '#home';
    window.history.pushState(null, '', isRoot ? '/' : `/${targetHash}`);
    setCurrentPage('home');
    if (targetHash && targetHash !== '#home') {
      setTimeout(() => {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Scroll spy to highlight active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'departments', 'testimonials', 'placements', 'sponsors', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [currentPage]);

  const handleOpenAdmissions = () => {
    if (currentPage === 'about') {
      handleNavigateToHome('#contact');
      return;
    }
    if (window.__lenis) {
      window.__lenis.scrollTo('#contact', { offset: -84, duration: 1.15 });
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleExploreDepartments = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo('#departments', { offset: -84, duration: 1.15 });
    } else {
      const deptsEl = document.getElementById('departments');
      if (deptsEl) {
        deptsEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleApplyForDepartment = (deptName: string) => {
    setInquiryDepartment(deptName);
    if (window.__lenis) {
      window.__lenis.scrollTo('#contact', { offset: -84, duration: 1.15 });
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#faf8f5] text-stone-900 selection:bg-amber-800 selection:text-white flex flex-col font-body">
        {/* Top Bar Navigation (Always present across Home, About, Campus, and Life pages) */}
        <Navbar
          onOpenAdmissions={handleOpenAdmissions}
          onExploreDepartments={handleExploreDepartments}
          onNavigateToAbout={handleNavigateToAbout}
          onNavigateToCampuses={handleNavigateToCampuses}
          onNavigateToLife={handleNavigateToLife}
          onNavigateToAdmissions={handleNavigateToAdmissions}
          onNavigateToRequirements={handleNavigateToRequirements}
          onNavigateToFeePayment={handleNavigateToFeePayment}
          onNavigateToApplyOnline={handleNavigateToApplyOnline}
          onNavigateToExamCell={handleNavigateToExamCell}
          onNavigateToPlacements={handleNavigateToPlacements}
        onNavigateToFireSafety={handleNavigateToFireSafety}
        onNavigateToLogistics={handleNavigateToLogistics}
        onNavigateToAviation={handleNavigateToAviation}
          onNavigateToContact={handleNavigateToContact}
          onNavigateToHome={() => handleNavigateToHome('#home')}
          onSelectDepartment={(dept) => {
            if (currentPage !== 'home') {
              handleNavigateToHome('#departments');
            }
            setSelectedDepartment(dept);
          }}
          onOpenExamCell={() => setIsExamCellOpen(true)}
          activeSection={activeSection}
          currentPage={currentPage}
        />

        {/* Main Content: Home sections, Dedicated About, Campuses, Campus Life, Admissions, or Requirements */}
        {currentPage === 'about' ? (
          <AboutOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
          />
        ) : currentPage === 'campuses' ? (
          <CampusOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToLife={handleNavigateToLife}
          />
        ) : currentPage === 'life' ? (
          <CampusLifeOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
          />
        ) : currentPage === 'admissions' ? (
          <AdmissionOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
          />
        ) : currentPage === 'requirements' ? (
          <RequirementOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
            onNavigateToAdmissions={handleNavigateToAdmissions}
            onNavigateToApplyOnline={handleNavigateToApplyOnline}
          />
        ) : currentPage === 'fee-payment' ? (
          <FeePaymentOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
            onNavigateToAdmissions={handleNavigateToAdmissions}
            onNavigateToRequirements={handleNavigateToRequirements}
            onNavigateToApplyOnline={handleNavigateToApplyOnline}
          />
        ) : currentPage === 'apply-online' ? (
          <ApplyOnlineOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
            onNavigateToAdmissions={handleNavigateToAdmissions}
            onNavigateToRequirements={handleNavigateToRequirements}
            onNavigateToFeePayment={handleNavigateToFeePayment}
          />
        ) : currentPage === 'examination-cell' ? (
          <ExaminationCellOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
            onNavigateToAdmissions={handleNavigateToAdmissions}
            onNavigateToRequirements={handleNavigateToRequirements}
            onNavigateToFeePayment={handleNavigateToFeePayment}
            onNavigateToApplyOnline={handleNavigateToApplyOnline}
          />
        ) : currentPage === 'contact' ? (
          <ContactOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
            onNavigateToAdmissions={handleNavigateToAdmissions}
            onNavigateToRequirements={handleNavigateToRequirements}
            onNavigateToFeePayment={handleNavigateToFeePayment}
            onNavigateToApplyOnline={handleNavigateToApplyOnline}
            initialDepartment={inquiryDepartment}
          />
        ) : currentPage === 'logistics-shipping' ? (
          <Logistics onOpenAdmissions={handleOpenAdmissions} />
        ) : currentPage === 'aviation' ? (
          <Aviation onOpenAdmissions={handleOpenAdmissions} />
        ) : currentPage === 'fire-safety' ? (
          <FireSafety onOpenAdmissions={handleOpenAdmissions} />
        ) : currentPage === 'placements' ? (
          <PlacementOverviewPage
            onBackToHome={() => handleNavigateToHome('#home')}
            onOpenAdmissions={handleOpenAdmissions}
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToCampuses={handleNavigateToCampuses}
            onNavigateToLife={handleNavigateToLife}
            onNavigateToAdmissions={handleNavigateToAdmissions}
            onNavigateToRequirements={handleNavigateToRequirements}
            onNavigateToFeePayment={handleNavigateToFeePayment}
            onNavigateToApplyOnline={handleNavigateToApplyOnline}
            onNavigateToExamCell={handleNavigateToExamCell}
            onNavigateToContact={handleNavigateToContact}
          />
        ) : (
          <main className="flex-1 site-main">
            {/* Full-Screen 100vh ASET Hero Banner with Scroll-Triggered Parallax */}
            <AsetHeroBanner
              onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
              onExploreDepartments={handleExploreDepartments}
              onOpenAdmissions={handleOpenAdmissions}
            />

            {/* Quantitative Metric Strip — plain wrapper (no transform) so truck overflow/stacking stays visible */}
            <div className="relative z-40 -mt-12 xs:-mt-16 sm:mt-0 overflow-visible">
              <KeyMetricsBar />
            </div>

            {/* Unified Aviation & Institutional Overview */}
            <SmoothSection className="relative z-20 bg-[#faf8f5]">
              <section
                id="aviation-education"
                className="site-section"
              >
                <div className="site-container">
                  {/* Aviation Introduction */}
                  <div className="w-full">
                    <div className="flex items-center gap-3 mb-4 sm:mb-5">
                      <span className="w-7 h-[2px] bg-gradient-to-r from-amber-700 to-orange-500" />
                      <span className="text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-amber-800">
                        Aviation Education at ASET
                      </span>
                    </div>

                    <h2 className="type-h1 text-stone-900">
                      Aviation Education with a{" "}
                      <span className="text-gradient-title font-bold">
                        DGCA-Approved Pilot Training Organisation
                      </span>{" "}
                      in Tamil Nadu
                    </h2>

                    <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-stone-600 leading-relaxed sm:leading-8">
                      Take your first step towards a pilot career with aviation education,
                      DGCA exam preparation and flight training pathways at ASET College.
                    </p>
                  </div>

                  {/* Institutional & Aviation Content */}
                  <div className="mt-10 sm:mt-14 lg:mt-16 space-y-12 sm:space-y-16 lg:space-y-20">
                    {/* Row 1: About ASET Group (Content Left, Image Right) */}
                    <div className="group grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
                      <div className="lg:col-span-6 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-6 h-[1.5px] bg-stone-400" />
                          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-stone-500">
                            About ASET Group
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-stone-900 leading-[1.15]">
                          ASET Group of Institutions – <span className="text-gradient-title">Shaping Education, Skills &amp; Future Careers </span>
                        </h3>

                        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
                          At ASET Group of Institutions, education goes beyond classroom
                          learning through diverse academic disciplines and practical skill
                          development. Our Chennai and Coimbatore campuses provide students
                          with pathways to explore their interests and pursue professional goals.
                        </p>

                        <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-5 sm:gap-6">
                          <a
                            href="#about"
                            className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-stone-800"
                          >
                            <span>Learn. Develop. Achieve.</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-stone-800 transition-colors hover:text-orange-600"
                          >
                            <span>Contact</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>

                      <div className="lg:col-span-6">
                        <div className="overflow-hidden rounded-2xl bg-stone-100 shadow-[0_12px_32px_rgba(41,37,36,0.10)]">
                          <img
                            src="/images/about-aset-group.jpg"
                            alt="ASET students in aviation uniforms gathered at the college"
                            className="block h-auto w-full aspect-[16/10] sm:aspect-[3/2] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 2: Our Aviation Advantage (Image Left, Content Right) */}
                    <div className="group grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
                      <div className="order-2 lg:order-1 lg:col-span-6">
                        <div className="overflow-hidden rounded-2xl bg-stone-100 shadow-[0_12px_32px_rgba(41,37,36,0.10)]">
                          <img
                            src="/images/aset-aviation-students.jpg?v=2"
                            alt="ASET students in aviation uniforms gathered at the college"
                            className="block h-auto w-full aspect-[16/10] sm:aspect-[3/2] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </div>
                      </div>

                      <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-6 h-[1.5px] bg-stone-400" />
                          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-stone-500">
                            Our Aviation Advantage
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-stone-900 leading-[1.15]">
                          Aviation Education, DGCA Training &amp; Pilot Training{" "}
                          <span className="text-gradient-title">
                            Under One Roof
                          </span>
                        </h3>

                        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
                          ASET College stands apart with its own Flying Training
                          Organisation (FTO), bringing aviation education, DGCA ground
                          classes and examination preparation, and practical pilot
                          training together through one connected aviation learning
                          pathway. This distinctive offering gives aspiring pilots an
                          opportunity to explore the academic and training stages of
                          their aviation journey through ASET.
                        </p>

                        <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-5 sm:gap-6">
                          <a
                            href="#courses"
                            className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-stone-800"
                          >
                            <span>Explore Pathway</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-stone-800 transition-colors hover:text-orange-600"
                          >
                            <span>Contact</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </SmoothSection>









            {/* Student Ambassadors & Gradient Scroll Spotlight */}
            <StudentSpotlightSection
              onOpenAdmissions={handleOpenAdmissions}
              onExploreDepartments={handleExploreDepartments}
            />

            {/* What We Stand For Section (Core Institutional Values) */}
            <WhatWeStandForSection />

            {/* Institutional Grade In All We Do (Horizontal Kinetic Pillar Showcase) */}
            <InstitutionalGradeSection onOpenAdmissions={handleOpenAdmissions} />

            {/* Our Difference / Operational Excellence Kinetic Showcase */}
            <OurDifferenceSection />

            {/* Our Placement Partners Section */}
            <SmoothSection>
              <CampusLifeSection
                onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
                onNavigateToPlacements={() => handleNavigateToPlacements('#placement-overview')}
              />
            </SmoothSection>

            {/* Step-by-Step Admissions Process Section with Animated Traveling Line */}
            <AdmissionsProcessSection onOpenAdmissions={handleOpenAdmissions} />

            {/* Department Section */}
            <DepartmentSection
              onSelectDepartment={(dept) => setSelectedDepartment(dept)}
              onApplyForDepartment={handleApplyForDepartment}
            />

            {/* Alumni Success Stories Section (Verified Placements & Career Journeys) */}
            <SmoothSection>
              <TestimonialsSection />
            </SmoothSection>

            {/* Life at ASET (Students Feedback with Auto-Moving Cards) */}
            <SmoothSection>
              <LifeAtAsetSection />
            </SmoothSection>

            {/* Global Partners & Sponsors Section */}
            <SmoothSection>
              <SponsorsSection />
            </SmoothSection>

            {/* Contact & Admissions Form */}
            <SmoothSection>
              <ContactSection
                initialDepartment={inquiryDepartment}
              />
            </SmoothSection>
          </main>
        )}

        {(
          currentPage === 'home' ||
          currentPage === 'about' ||
          currentPage === 'campuses' ||
          currentPage === 'life' ||
          currentPage === 'admissions' ||
          currentPage === 'requirements' ||
          currentPage === 'apply-online'
        ) && <ProgrammeDisclaimer />}

        {/* Institutional Footer (Always present on Home, About, Campus, Life, and Admissions pages) */}
        <Footer
          onOpenAdmissions={handleOpenAdmissions}
          onOpenVirtualTour={() => setIsVirtualTourOpen(true)}
          onNavigateToAbout={handleNavigateToAbout}
          onNavigateToCampuses={handleNavigateToCampuses}
          onNavigateToLife={handleNavigateToLife}
          onNavigateToAdmissions={handleNavigateToAdmissions}
          onNavigateToRequirements={handleNavigateToRequirements}
          onNavigateToFeePayment={handleNavigateToFeePayment}
          onNavigateToApplyOnline={handleNavigateToApplyOnline}
          onNavigateToExamCell={handleNavigateToExamCell}
          onNavigateToPlacements={handleNavigateToPlacements}
        onNavigateToFireSafety={handleNavigateToFireSafety}
        onNavigateToLogistics={handleNavigateToLogistics}
        onNavigateToAviation={handleNavigateToAviation}
          onNavigateToContact={handleNavigateToContact}
        />

        {/* Interactive Curriculum & Syllabus Modal */}
        <CurriculumModal
          department={selectedDepartment}
          onClose={() => setSelectedDepartment(null)}
          onApply={handleApplyForDepartment}
        />

        {/* Interactive 360 Campus Tour Modal */}
        <VirtualTourModal
          isOpen={isVirtualTourOpen}
          onClose={() => setIsVirtualTourOpen(false)}
        />

        {/* Interactive Examination Cell (COE) Modal */}
        <ExaminationCellModal
          isOpen={isExamCellOpen}
          onClose={() => setIsExamCellOpen(false)}
        />
      </div>
    </SmoothScrollProvider>
  );
}
