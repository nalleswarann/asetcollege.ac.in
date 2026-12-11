import React, { useRef } from 'react';
import { Users, GraduationCap, Handshake, TrendingUp } from 'lucide-react';
import { LogisticsContainerTruck } from './LogisticsContainerTruck';

export const KeyMetricsBar: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const metrics = [
    {
      icon: Users,
      value: '5000+',
      sub: 'Alumni in India & Abroad',
      label:
        'A growing global alumni community building careers across aviation, safety, logistics, commerce and management.',
    },
    {
      icon: GraduationCap,
      value: '99%',
      sub: 'Placement Records',
      label:
        'Consistent placement outcomes supported by dedicated career guidance and industry recruitment partnerships.',
    },
    {
      icon: Handshake,
      value: '200+',
      sub: "MOU's and Tie-Ups",
      label:
        'Active academic and industry collaborations that expand internships, training pathways and career opportunities.',
    },
    {
      icon: TrendingUp,
      value: '1CR+',
      sub: 'Highest Package',
      label:
        'High-growth career packages achieved by ASET graduates across leading domestic and international organisations.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative z-40 site-container--prose font-sans overflow-visible"
    >
      {/*
        Runway padding reserves space for the full truck (body + SVG wheels).
        Truck is painted AFTER the card at z-50 so wheels are never under the white surface.
      */}
      <div className="relative overflow-visible pt-[4.25rem] sm:pt-[5rem] md:pt-24 lg:pt-[6.5rem]">
        <div className="relative z-10 rounded-2xl sm:rounded-3xl lg:rounded-[28px] bg-white border border-stone-200 shadow-xl shadow-stone-900/10">
          {/* Inner clip keeps metric cells inside radius without clipping the truck sibling */}
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-[28px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((m, idx) => {
                const Icon = m.icon;
                const isLast = idx === metrics.length - 1;
                const isLeftCol = idx % 2 === 0;

                return (
                  <article
                    key={m.sub}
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
                        {m.sub}
                      </h3>
                    </div>

                    <div className="flex min-h-[3.25rem] sm:min-h-[3.5rem] items-end">
                      <p className="m-0 text-[clamp(2rem,1.4rem+2.2vw,3rem)] font-heading font-extrabold tracking-tight leading-none tabular-nums">
                        <span className="text-gradient-title">{m.value}</span>
                      </p>
                    </div>

                    <p className="mt-auto m-0 text-xs sm:text-[13px] text-stone-600 leading-relaxed font-sans font-normal text-pretty">
                      {m.label}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-50 h-[4.25rem] sm:h-[5rem] md:h-24 lg:h-[6.5rem] overflow-visible">
          <LogisticsContainerTruck targetRef={sectionRef} />
        </div>
      </div>
    </section>
  );
};
