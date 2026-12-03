import { ArrowRight } from 'lucide-react';

interface FinalCtaAndFooterProps {
  onOpenDemo: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function FinalCtaAndFooter({ onOpenDemo, onOpenLegal }: FinalCtaAndFooterProps) {
  return (
    <>
      {/* Final CTA Section */}
      <section className="border-t border-slate-200/80 bg-slate-900 py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Turn More Inquiries Into Appointments
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            See how DentFlow handles your clinic’s real WhatsApp inquiries, follow-ups, and appointment reminders in a personalized 15-minute walkthrough.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 whitespace-nowrap cursor-pointer"
            >
              <span>Schedule a Free Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                Dent<span className="text-blue-600">Flow</span>
              </span>
              <p className="mt-1.5 text-sm text-slate-600">
                Turn WhatsApp Inquiries Into Appointments
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
              <a
                href="mailto:hello@dentflow.in"
                className="transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
              >
                hello@dentflow.in
              </a>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 cursor-pointer"
              >
                Terms
              </button>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} DentFlow Healthcare Software. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
