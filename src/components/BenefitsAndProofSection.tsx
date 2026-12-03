import { Check } from 'lucide-react';
import { CLINIC_BENEFITS } from '../data/dentflowData';

const EARLY_ACCESS_HIGHLIGHTS = [
  'Personalized setup',
  'Workflow customization',
  'Priority support',
  'Founder-led onboarding',
];

export function BenefitsAndProofSection() {
  return (
    <section id="benefits" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Clinical Benefits */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-blue-600">
              Measurable Clinic Outcomes
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Designed Around Full Appointment Books, Not Busywork
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Dental practices using DentFlow turn existing inquiry volume into predictable daily consultations while giving front-desk staff hours back every week.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CLINIC_BENEFITS.map((benefit, idx) => (
              <div
                key={benefit.title}
                className={`rounded-xl border border-slate-200 bg-white p-6 ${
                  idx === CLINIC_BENEFITS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {benefit.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Early Access Cohort */}
        <div className="mt-20 border-t border-slate-200 pt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-600">
              Early Access
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Currently onboarding our first 10 dental clinics
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We are working with a small group of clinics in Patiala, Chandigarh and Panchkula to shape DentFlow.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EARLY_ACCESS_HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {item}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
