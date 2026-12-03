import { useState } from 'react';
import { BellRing, CalendarClock, CheckCheck, LayoutDashboard, MessageSquareReply } from 'lucide-react';
import { TREATMENT_REPLY_PREVIEWS } from '../data/dentflowData';

export function FeaturesSection() {
  const [selectedTopicId, setSelectedTopicId] = useState(TREATMENT_REPLY_PREVIEWS[0].id);
  const activePreview =
    TREATMENT_REPLY_PREVIEWS.find((item) => item.id === selectedTopicId) ??
    TREATMENT_REPLY_PREVIEWS[0];

  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-blue-600">
            Built for Patient Conversion
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Consistent, Human-Sounding Follow-Up From First Message to Chair
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            DentFlow handles the repetitive messaging work automatically so your reception team can greet walk-in patients without letting a single WhatsApp lead go cold.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Feature 1: Wide marquee card (col-span-7) */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                  01 · Instant Response
                </span>
                <MessageSquareReply className="h-5 w-5 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Instant WhatsApp Replies
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Automatically answer common patient questions on treatment pricing, clinic hours, and availability in under 10 seconds—day or night.
              </p>

              {/* Interactive Treatment Question Tabs */}
              <div
                role="tablist"
                aria-label="Sample patient treatment inquiries"
                className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
              >
                {TREATMENT_REPLY_PREVIEWS.map((topic) => (
                  <button
                    key={topic.id}
                    role="tab"
                    type="button"
                    aria-selected={selectedTopicId === topic.id}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedTopicId === topic.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Message Preview Surface */}
            <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800">
                  {activePreview.patientMsg}
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[88%] rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs leading-relaxed text-white">
                  <p>{activePreview.botReply}</p>
                  <div className="mt-1.5 flex items-center justify-end gap-1.5 font-mono text-[11px] text-blue-100">
                    <span>{activePreview.outcome}</span>
                    <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Col-span-5 */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                  02 · Lead Nurture
                </span>
                <CalendarClock className="h-5 w-5 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Automated Follow-Ups
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Continue conversations with interested patients who checked prices or asked about slots, then got busy before booking.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-slate-100 pt-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-900">4-Hour Gentle Check-In</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Shares open consultation times for the week
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">+4h</span>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs font-semibold text-slate-900">24-Hour Value Follow-Up</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Answers common concern (painless care & EMI)
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">+24h</span>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs font-semibold text-slate-900">Day 3 Slot Priority Notice</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Stops automatically the moment they book
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">+72h</span>
              </div>
            </div>
          </div>

          {/* Feature 3: Col-span-5 */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                  03 · Attendance Protection
                </span>
                <BellRing className="h-5 w-5 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Appointment Reminders
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Reduce no-shows with timely WhatsApp reminders 24 hours and 2 hours before visits—complete with clinic map pin and one-tap reschedule.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Reminder sent · 24h prior</span>
                <span className="font-medium text-emerald-700">Confirmed</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                “Hi Arjun, reminder for your Root Canal consultation tomorrow at 11:00 AM with Dr. Deshmukh. Reply YES to confirm or RESCHEDULE.”
              </p>
            </div>
          </div>

          {/* Feature 4: Wide card (col-span-7) */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                  04 · Full Visibility
                </span>
                <LayoutDashboard className="h-5 w-5 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Lead Tracking Dashboard
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Track every inquiry from first WhatsApp message to booked appointment in one clean workspace—so clinic owners always know conversion rates and pending leads.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-slate-200/80 pt-6">
              <div>
                <p className="text-xs text-slate-500">Inquiry Stage</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900">
                  First Message Logged
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Source & treatment need captured automatically
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Nurture Stage</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900">
                  Follow-Up Status
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  See which step each patient is currently on
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Booked Stage</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-900">
                  Confirmed Chair Slot
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Clear attribution for ads, Google & referrals
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
