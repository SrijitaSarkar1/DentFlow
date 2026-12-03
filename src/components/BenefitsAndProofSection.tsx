import { useState } from 'react';
import { Check } from 'lucide-react';
import { CLINIC_BENEFITS, TESTIMONIALS } from '../data/dentflowData';

function DoctorAvatar({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={alt}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 font-display text-sm font-semibold text-blue-700"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover object-[50%_20%]"
    />
  );
}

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

        {/* Part 2: Adjacent Social Proof from Dental Clinics */}
        <div className="mt-20 border-t border-slate-200 pt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-600">
              Trusted by Modern Dental Practices
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              How Clinics Recover Missed Leads and Cut No-Shows
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-blue-600 tabular-nums">
                    {item.outcome}
                  </p>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-800">
                    “{item.quote}”
                  </blockquote>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500">
                    {item.before}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-slate-200/80 pt-5">
                  <DoctorAvatar
                    src={item.image}
                    alt={`${item.name}, ${item.role} at ${item.clinic}`}
                    initials={item.initials}
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {item.role} · {item.clinic}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
