import { useState } from 'react';
import { Check, FastForward, Loader2, MessageSquare, RotateCcw } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Lead } from '../../types/clinic';

interface FollowUpsTabProps {
  clinicName: string;
  leads: Lead[];
  onLeadsChanged: () => Promise<void>;
  onError: (message: string | null) => void;
}

type MessageLanguage = 'hinglish' | 'english';

const FOLLOW_UP_THRESHOLDS_DAYS = [0, 1, 3] as const;

function formatWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}

function buildFollowUpMessage(
  lead: Lead,
  clinicName: string,
  stepIndex: number,
  language: MessageLanguage
): string {
  if (language === 'hinglish') {
    switch (stepIndex) {
      case 0:
        return `Namaste ${lead.name} ji, ${clinicName} se message kar rahe hain. Aapne ${lead.treatment} ke baare mein enquiry ki thi. Kya aap consultation ke liye aaj ya kal ka koi time slot book karna chahenge?`;
      case 1:
        return `Hello ${lead.name} ji, ${clinicName} se gentle reminder hai. Aapke ${lead.treatment} ke liye doctor ke paas kuch slots available hain. Batayein kaunsa din aur time aapko suit karega?`;
      default:
        return `Namaste ${lead.name} ji, ${clinicName} se final check-in hai. Agar aap ${lead.treatment} ke liye visit plan kar rahe hain toh humein bata dein, hum aapka slot reserve kar denge.`;
    }
  }

  switch (stepIndex) {
    case 0:
      return `Hello ${lead.name}, thank you for contacting ${clinicName} regarding ${lead.treatment}. Would you like to book a consultation slot today or tomorrow?`;
    case 1:
      return `Hi ${lead.name}, just checking in from ${clinicName} about your ${lead.treatment} inquiry. We have a few consultation slots available this week—let us know what time works best for you.`;
    default:
      return `Hello ${lead.name}, one final follow-up from ${clinicName} regarding ${lead.treatment}. Whenever you are ready to schedule a visit, reply here and we will hold a slot for you.`;
  }
}

export function FollowUpsTab({
  clinicName,
  leads,
  onLeadsChanged,
  onError,
}: FollowUpsTabProps) {
  const [language, setLanguage] = useState<MessageLanguage>('hinglish');
  const [demoDayOffset, setDemoDayOffset] = useState(0);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const effectiveNowMs = Date.now() + demoDayOffset * 24 * 60 * 60 * 1000;

  const dueLeads = leads.filter((lead) => {
    if (lead.status === 'booked' || lead.status === 'lost') return false;
    if (lead.follow_up_step < 0 || lead.follow_up_step >= 3) return false;

    const createdMs = new Date(lead.created_at).getTime();
    const ageDays = Math.max(0, (effectiveNowMs - createdMs) / (24 * 60 * 60 * 1000));
    const requiredDays = FOLLOW_UP_THRESHOLDS_DAYS[lead.follow_up_step];
    return ageDays >= requiredDays;
  });

  const advanceFollowUp = async (lead: Lead) => {
    onError(null);
    setUpdatingId(lead.id);
    try {
      const nextStep = lead.follow_up_step + 1;
      const nextStatus = lead.status === 'new' ? 'contacted' : lead.status;

      const { error } = await supabase
        .from('leads')
        .update({
          follow_up_step: nextStep,
          status: nextStatus,
        })
        .eq('id', lead.id);

      if (error) {
        onError(error.message);
        return;
      }

      await onLeadsChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not update follow-up status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSendOnWhatsApp = async (lead: Lead, messageText: string) => {
    const waPhone = formatWhatsAppNumber(lead.phone);
    const url = `https://wa.me/${waPhone}?text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank', 'noopener');
    await advanceFollowUp(lead);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Due Follow-Ups ({dueLeads.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Message 1 on day 0, Message 2 after 1 day, Message 3 after 3 days.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Hinglish / English Toggle */}
          <div
            role="group"
            aria-label="Message template language"
            className="inline-flex items-center rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setLanguage('hinglish')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                language === 'hinglish'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setLanguage('english')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                language === 'english'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDemoDayOffset((prev) => prev + 1)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 cursor-pointer"
          >
            <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Skip 1 day (demo)</span>
          </button>

          {demoDayOffset > 0 && (
            <button
              type="button"
              onClick={() => setDemoDayOffset(0)}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+{demoDayOffset}d (Reset)</span>
            </button>
          )}
        </div>
      </div>

      {/* Due Leads List */}
      {dueLeads.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
          <p className="text-sm font-medium text-slate-700">No follow-ups due right now.</p>
          <p className="mt-1 text-xs text-slate-500">
            Add a new lead or use "Skip 1 day (demo)" to preview upcoming Day 1 and Day 3 messages.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {dueLeads.map((lead) => {
            const messageNumber = lead.follow_up_step + 1;
            const messageText = buildFollowUpMessage(
              lead,
              clinicName,
              lead.follow_up_step,
              language
            );
            const isUpdating = updatingId === lead.id;

            return (
              <div
                key={lead.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-semibold text-slate-900">
                        {lead.name}
                      </h3>
                      <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                        Message {messageNumber} of 3
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      <span className="font-mono text-slate-700">{lead.phone}</span> · {lead.treatment} · {lead.source}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-800">
                  {messageText}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => handleSendOnWhatsApp(lead, messageText)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                  >
                    {isUpdating ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Send on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => advanceFollowUp(lead)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mark sent</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
