import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/dentflowData';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-blue-600">
            Simple Clinic Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Plans That Pay for Themselves in a Single Booked Consultation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Transparent monthly pricing with no setup surprises. Upgrade or adjust as your practice grows.
          </p>
        </div>

        <div className="mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-8 ${
                  isHighlighted
                    ? 'border-blue-600 ring-1 ring-blue-600/20 shadow-[0_16px_40px_-12px_rgba(37,99,235,0.12)]'
                    : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {tier.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-xs font-semibold text-blue-600">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{tier.audience}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-sm text-slate-500">{tier.period}</span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {tier.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.name)}
                  className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isHighlighted
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
