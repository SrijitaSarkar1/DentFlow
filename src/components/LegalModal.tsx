import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal notice"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 id="legal-modal-title" className="font-display text-xl font-bold text-slate-900">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          {isPrivacy ? (
            <>
              <p>
                DentFlow processes clinic inquiry metadata and WhatsApp conversation logs strictly on behalf of subscribed dental practices to facilitate patient appointment scheduling and reminders.
              </p>
              <p>
                Patient phone numbers and consultation messages are encrypted in transit and at rest, never sold to third parties, and remain solely under the clinic’s data stewardship.
              </p>
              <p>
                For privacy requests or data deletion inquiries, contact{' '}
                <a href="mailto:hello@dentflow.in" className="font-medium text-blue-600 underline">
                  hello@dentflow.in
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                DentFlow provides automated WhatsApp follow-up, appointment reminder, and lead-tracking software for authorized dental clinics and healthcare practices.
              </p>
              <p>
                Clinics are responsible for obtaining appropriate patient communication consent in accordance with WhatsApp Business messaging guidelines and applicable healthcare regulations.
              </p>
              <p>
                Subscriptions are billed monthly and may be upgraded or cancelled prior to the next billing cycle by contacting{' '}
                <a href="mailto:hello@dentflow.in" className="font-medium text-blue-600 underline">
                  hello@dentflow.in
                </a>
                .
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
