import { useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroDashboard } from './components/HeroDashboard';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BenefitsAndProofSection } from './components/BenefitsAndProofSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { DemoModal } from './components/DemoModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('Pro');
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const openDemo = (plan?: string) => {
    if (plan) {
      setSelectedPlan(plan);
    }
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenDemo={openDemo} />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[540px] bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-white"
          />

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-wide text-blue-600">
                More Inquiries, More Smiles
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-950 text-balance">
                Never Lose a Dental Inquiry Again
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                DentFlow helps dental clinics automate WhatsApp follow-ups, reduce missed inquiries, and convert more patient conversations into booked appointments.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openDemo()}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap cursor-pointer"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
                >
                  <PlayCircle className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>See How It Works</span>
                </a>
              </div>

              <p className="mt-5 text-xs text-slate-500">
                Built for WhatsApp Business · 30-minute clinic setup · No extra front-desk staff required
              </p>
            </div>

            {/* Hero Visual: Interactive Dashboard Mockup */}
            <div className="mt-12 sm:mt-14">
              <HeroDashboard />
              <p className="mt-3 text-center text-xs text-slate-500">
                Sample data for illustration
              </p>
            </div>
          </div>
        </section>

        <ProblemSection />
        <FeaturesSection />
        <HowItWorksSection onOpenDemo={() => openDemo()} />
        <BenefitsAndProofSection />
        <PricingSection onSelectPlan={(plan) => openDemo(plan)} />
        <FaqSection />
        <FinalCtaAndFooter
          onOpenDemo={() => openDemo()}
          onOpenLegal={(type) => setLegalType(type)}
        />
      </main>

      <DemoModal
        isOpen={demoModalOpen}
        initialPlan={selectedPlan}
        onClose={() => setDemoModalOpen(false)}
      />
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
