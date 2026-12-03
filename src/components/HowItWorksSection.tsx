import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/dentflowData';

interface HowItWorksSectionProps {
  onOpenDemo: () => void;
}

export function HowItWorksSection({ onOpenDemo }: HowItWorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = HOW_IT_WORKS_STEPS[activeIndex];

  return (
    <section id="how-it-works" className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-600">
              How DentFlow Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              From WhatsApp Message to Confirmed Chair in Five Automated Steps
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Select any step below to see what your patient sees and how your clinic benefits without manual effort.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Interactive 5-Step List */}
          <div className="lg:col-span-7 space-y-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-start gap-4 rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'border-blue-600 bg-white shadow-xs'
                      : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                      isActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Step Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono font-semibold text-blue-600 tabular-nums">
                Step {currentStep.step} of 05
              </span>
              <span>{currentStep.previewLabel}</span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
              {currentStep.title}
            </h3>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm leading-relaxed text-slate-800">
                {currentStep.previewContent}
              </p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs font-medium text-slate-500">Clinic Outcome</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {currentStep.clinicImpact}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <span>Next step</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenDemo}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                See It Live in Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
