import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  initialPlan?: string;
  onClose: () => void;
}

export function DemoModal({ isOpen, initialPlan, onClose }: DemoModalProps) {
  const [doctorName, setDoctorName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState(initialPlan || 'Pro');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlan) {
      setPlan(initialPlan);
    }
  }, [initialPlan]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!doctorName.trim() || !clinicName.trim()) {
      setError('Please enter your name and clinic name.');
      return;
    }

    const cleanedPhone = phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp phone number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid clinic email address.');
      return;
    }

    const message = [
      'Hi, I would like to book a DentFlow demo.',
      `Name: ${doctorName.trim()}`,
      `Clinic: ${clinicName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Plan: ${plan}`,
    ].join('\n');

    window.open(
      'https://wa.me/919465529713?text=' + encodeURIComponent(message),
      '_blank',
      'noopener'
    );

    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setDoctorName('');
    setClinicName('');
    setPhone('');
    setEmail('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3
              id="demo-modal-title"
              className="mt-4 font-display text-xl font-bold text-slate-900"
            >
              Almost done: send the WhatsApp message
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              WhatsApp should have opened with your request for{' '}
              <span className="font-semibold text-slate-900">{clinicName}</span>. Press send there, and we will reply to confirm a demo time.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 cursor-pointer"
            >
              Back to DentFlow
            </button>
          </div>
        ) : (
          <>
            <h3
              id="demo-modal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              Schedule a Free Clinic Demo
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              See how DentFlow automates WhatsApp follow-ups and reminders for your clinic in 15 minutes.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="demo-name" className="block text-xs font-medium text-slate-700">
                  Doctor / Coordinator Name
                </label>
                <input
                  id="demo-name"
                  type="text"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  placeholder="Dr. Priya Sharma"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <label htmlFor="demo-clinic" className="block text-xs font-medium text-slate-700">
                  Dental Clinic Name
                </label>
                <input
                  id="demo-clinic"
                  type="text"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  placeholder="SmileCraft Dental Studio"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="demo-phone" className="block text-xs font-medium text-slate-700">
                    WhatsApp Number
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="demo-plan" className="block text-xs font-medium text-slate-700">
                    Plan Interest
                  </label>
                  <select
                    id="demo-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="Starter">Starter (₹999/mo)</option>
                    <option value="Pro">Pro (₹2,999/mo)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="demo-email" className="block text-xs font-medium text-slate-700">
                  Work Email
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clinic@smilecraft.in"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
              >
                Book Free Demo
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
