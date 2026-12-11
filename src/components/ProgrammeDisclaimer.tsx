import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const ProgrammeDisclaimer: React.FC = () => (
  <section
    aria-labelledby="programme-disclaimer-title"
    className="site-container--prose py-6 sm:py-8"
  >
    <div className="relative isolate flex min-h-60 flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#c2410c] via-[#c0262d] to-[#b91c1c] px-5 py-9 text-center shadow-lg shadow-orange-950/15 sm:min-h-64 sm:px-10 sm:py-12 lg:min-h-72 lg:px-16">
      <div
        aria-hidden="true"
        className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white sm:mb-5 sm:h-11 sm:w-11"
      >
        <ShieldCheck className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={1.8} />
      </div>
      <div className="w-full max-w-4xl">
        <h2
          id="programme-disclaimer-title"
          className="programme-disclaimer__title text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl"
        >
          Programme &amp; Course Disclaimer
        </h2>
        <p className="programme-disclaimer__body mx-auto mt-3 max-w-3xl text-sm font-normal leading-relaxed text-white/95 sm:mt-4 sm:text-base sm:leading-7">
          All programme details are subject to institutional guidelines and may be revised. Students are encouraged to verify the latest course, eligibility and admission information with ASET College before enrolment. Certification and career opportunities depend on the relevant requirements.
        </p>
      </div>
    </div>
  </section>
);
