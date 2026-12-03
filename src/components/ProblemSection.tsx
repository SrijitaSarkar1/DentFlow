import { useState } from 'react';
import { PAIN_POINTS } from '../data/dentflowData';

export function ProblemSection() {
  const [dailyInquiries, setDailyInquiries] = useState<number>(15);

  // Conservative clinic estimates: 35% of manual inquiries go cold due to delayed replies/missed follow-ups,
  // and DentFlow recovers ~55% of those into consultations averaging ₹4,500 initial treatment value.
  const monthlyInquiries = dailyInquiries * 26;
  const atRiskInquiries = Math.round(monthlyInquiries * 0.35);
  const recoverableConsultations = Math.round(atRiskInquiries * 0.55);
  const estimatedMonthlyRecovery = (recoverableConsultations * 4500).toLocaleString('en-IN');

  return (
    <section className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-blue-600">
              The Front-Desk Bottleneck
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Every Missed Message Is a Lost Patient
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Your clinical team focuses on patients in the chair. Meanwhile, new inquiries arrive on WhatsApp during procedures, lunch breaks, and late evenings—and patients rarely wait hours for a reply.
            </p>

            {/* Interactive Clinic Inquiry Leak Estimator */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="daily-inquiry-range"
                  className="text-sm font-semibold text-slate-900"
                >
                  Estimate your monthly recovery
                </label>
                <span className="font-mono text-sm font-semibold text-blue-600 tabular-nums">
                  {dailyInquiries} inquiries / day
                </span>
              </div>

              <input
                id="daily-inquiry-range"
                type="range"
                min={5}
                max={40}
                step={5}
                value={dailyInquiries}
                onChange={(e) => setDailyInquiries(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
              />

              <div className="mt-2 flex justify-between font-mono text-xs text-slate-400 tabular-nums">
                <span>5/day</span>
                <span>20/day</span>
                <span>40/day</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                <div>
                  <p className="text-xs text-slate-500">Recoverable bookings</p>
                  <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                    +{recoverableConsultations} / mo
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Est. patient revenue</p>
                  <p className="mt-1 font-mono text-xl font-bold text-blue-600 tabular-nums">
                    ₹{estimatedMonthlyRecovery}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right structured pain points list */}
          <div className="lg:col-span-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {PAIN_POINTS.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 p-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="max-w-md">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>

                <div className="pl-7 sm:pl-0 sm:text-right shrink-0">
                  <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                    {item.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
