import React from 'react';
import { motion } from 'motion/react';
import { Landmark, Award } from 'lucide-react';
import {
  ScrollHeading,
  ScrollParagraph,
  ScrollEyebrow,
  ScrollAction,
} from './ScrollTypography';
import asetCampusMain from '../assets/images/aset-campus-main-building.webp';

export const AboutSection: React.FC = () => {

  const pillars = [
    {
      title: '01. Practical & Industry-Focused Learning',
      desc: 'Hands-on activities, live projects, safety simulations, firefighting demonstrations, and domain-specific labs.',
    },
    {
      title: '02. Monthly Industrial Visits (IV)',
      desc: 'Guided field visits to airports, seaports, logistics warehouses, ISRO facilities, Global Infocity, SRF, Hatsun Agro, Welspun, and APPL Industries.',
    },
    {
      title: '03. Internships & Corporate Exposure',
      desc: 'Practical internships with DGCA, Airports Authority of India (AAI), L&T, DHL, and Maersk, alongside an MBA structure with one major project, two mini-projects, and a summer internship.',
    },
    {
      title: '04. International Exposure & Placement Training',
      desc: 'Global academic exposure, student exchange, Dubai Alumni Meet for Fire & Safety careers, and 12-area structured placement training including Aptitude, Communication, GD, Mock Interviews, Leadership & Soft Skills.',
    },
  ];

  return (
    <section id="about" className="relative site-section bg-[#faf8f5]/86 backdrop-blur-xl text-stone-900 border-b border-stone-200/90 overflow-hidden">
      {/* Warm Ambient Backdrop Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-20 w-[45vw] max-w-[500px] h-[45vw] max-h-[500px] rounded-full bg-gradient-to-bl from-orange-400/8 via-rose-400/6 to-transparent blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-20 w-[40vw] max-w-[450px] h-[40vw] max-h-[450px] rounded-full bg-gradient-to-tr from-amber-400/7 via-orange-400/5 to-transparent blur-[100px] pointer-events-none"
      />

      <div className="site-container--prose relative z-10">
        {/* Curatorial Header */}
        <div className="section-header">
          <div className="space-y-3 max-w-2xl">
            <ScrollEyebrow delay={0.04}>
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                KNOWLEDGE · AMBITION · ACHIEVEMENT
              </span>
            </ScrollEyebrow>
            <ScrollHeading delay={0.12} className="type-h2 text-stone-900">
              ASET Group of Institutions –{' '}
              <span className="text-gradient-title">Shaping Education, Skills &amp; Future Careers</span>
            </ScrollHeading>
          </div>
          <ScrollParagraph delay={0.22} className="text-sm sm:text-base text-stone-600 max-w-md leading-relaxed self-start md:self-end">
            Our Chennai and Coimbatore campuses provide students with pathways to explore their interests and pursue professional goals.
          </ScrollParagraph>
        </div>

        {/* Editorial Essay & 4 Foundational Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <ScrollHeading as="h3" delay={0.08} className="text-2xl font-serif font-semibold font-semibold text-stone-900">
              Aviation Education, DGCA Training &amp;{' '}
              <span className="text-gradient-accent font-medium">Pilot Training Under One Roof</span>
            </ScrollHeading>
            <ScrollParagraph delay={0.16} className="text-stone-700 text-base sm:text-lg leading-relaxed first-letter:text-6xl first-letter:font-normal first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-amber-950">
              ASET College stands apart with its own Flying Training Organisation (FTO), bringing aviation education, DGCA ground classes and examination preparation, and practical pilot training together through one connected aviation learning pathway. This distinctive offering gives aspiring pilots an opportunity to explore the academic and training stages of their aviation journey through ASET.
            </ScrollParagraph>
            <ScrollParagraph delay={0.24} className="text-stone-700 text-base leading-relaxed">
              Education at ASET goes beyond classroom learning through diverse academic disciplines and practical skill development across the Chennai and Coimbatore campuses.
            </ScrollParagraph>

            {/* National & International Recognition Banner */}
            <ScrollAction delay={0.3} className="p-5 bg-amber-50/70 border-l-4 border-amber-800 rounded-r-sm space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-amber-900 font-bold">
                <Award className="w-4 h-4" />
                <span>Learning Beyond the Classroom</span>
              </div>
              <p className="text-sm sm:text-[15px] text-stone-800 leading-relaxed font-normal">
                Aviation education, DGCA ground training and practical pilot training are brought together through ASET’s own Flying Training Organisation.
              </p>
            </ScrollAction>
          </div>

          {/* Right Column: 4 Pillars of Practical Learning & Exposure */}
          <div className="lg:col-span-6 space-y-6">
            {/* Architectural Campus Photo Showcase */}
            <div className="relative rounded-3xl overflow-hidden aspect-[16/9] shadow-lg border border-stone-200 group bg-stone-900">
              <img
                src={asetCampusMain}
                alt="ASET College Chennai Flagship Campus"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <span className="text-[11px] font-mono text-amber-300 font-bold uppercase tracking-wider block">
                    Campus Infrastructure
                  </span>
                  <span className="font-serif font-semibold text-sm sm:text-base">
                    Chennai &amp; Coimbatore Campuses
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-widest">
                  Est. 2013
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pb-2 border-b border-stone-200">
              <h4 className="text-xs font-sans uppercase tracking-widest text-stone-500 font-semibold">
                Core Pillars · Practical Learning &amp; Exposure
              </h4>
              <span className="text-xs font-sans text-amber-900 font-semibold">
                Chennai &amp; Coimbatore
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-5 sm:p-6 glass-card rounded-2xl hover:shadow-xl hover:border-amber-400/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-sm font-bold text-stone-900 mb-2 font-serif font-semibold">
                      {pillar.title}
                    </h5>
                    <p className="text-xs text-stone-600 leading-relaxed font-sans">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
