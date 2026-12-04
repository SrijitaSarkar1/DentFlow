import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, Loader2, XCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Appointment, Lead } from '../../types/clinic';

interface AppointmentsTabProps {
  clinicId: string;
  leads: Lead[];
  appointments: Appointment[];
  preselectedLeadId: string | null;
  onClearPreselectedLead: () => void;
  onDataChanged: () => Promise<void>;
  onError: (message: string | null) => void;
}

interface TimeSlot {
  value: string;
  label: string;
  blocked: boolean;
}

const CLINIC_SLOTS: TimeSlot[] = [
  { value: '10:00', label: '10:00 AM', blocked: false },
  { value: '10:30', label: '10:30 AM', blocked: false },
  { value: '11:00', label: '11:00 AM', blocked: false },
  { value: '11:30', label: '11:30 AM', blocked: false },
  { value: '12:00', label: '12:00 PM', blocked: false },
  { value: '12:30', label: '12:30 PM', blocked: false },
  { value: '13:00', label: '1:00 PM', blocked: true },
  { value: '13:30', label: '1:30 PM', blocked: true },
  { value: '14:00', label: '2:00 PM', blocked: false },
  { value: '14:30', label: '2:30 PM', blocked: false },
  { value: '15:00', label: '3:00 PM', blocked: false },
  { value: '15:30', label: '3:30 PM', blocked: false },
  { value: '16:00', label: '4:00 PM', blocked: false },
  { value: '16:30', label: '4:30 PM', blocked: false },
];

function getTodayLocalDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildSlotDate(dateStr: string, slotValue: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = slotValue.split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute, 0, 0);
}

export function AppointmentsTab({
  clinicId,
  leads,
  appointments,
  preselectedLeadId,
  onClearPreselectedLead,
  onDataChanged,
  onError,
}: AppointmentsTabProps) {
  const todayStr = getTodayLocalDate();
  const openLeads = useMemo(
    () => leads.filter((l) => l.status !== 'booked' && l.status !== 'lost'),
    [leads]
  );

  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [booking, setBooking] = useState(false);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedLeadId && openLeads.some((l) => l.id === preselectedLeadId)) {
      setSelectedLeadId(preselectedLeadId);
      onClearPreselectedLead();
      return;
    }

    if (!selectedLeadId || !openLeads.some((l) => l.id === selectedLeadId)) {
      setSelectedLeadId(openLeads[0]?.id ?? '');
    }
  }, [preselectedLeadId, openLeads, selectedLeadId, onClearPreselectedLead]);

  const bookedTimestamps = useMemo(() => {
    const set = new Set<number>();
    for (const appt of appointments) {
      set.add(new Date(appt.starts_at).getTime());
    }
    return set;
  }, [appointments]);

  const handleConfirmBooking = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    onError(null);

    if (!selectedLeadId) {
      setFormError('Please select an open lead.');
      return;
    }

    if (!selectedDate || selectedDate < todayStr) {
      setFormError('Please choose today or a future date.');
      return;
    }

    if (!selectedSlot) {
      setFormError('Please pick a 30-minute time slot.');
      return;
    }

    const slotMeta = CLINIC_SLOTS.find((s) => s.value === selectedSlot);
    if (!slotMeta || slotMeta.blocked) {
      setFormError('Selected slot is blocked.');
      return;
    }

    const startsAt = buildSlotDate(selectedDate, selectedSlot);

    setBooking(true);
    try {
      const { error: insertError } = await supabase.from('appointments').insert({
        clinic_id: clinicId,
        lead_id: selectedLeadId,
        starts_at: startsAt.toISOString(),
      });

      if (insertError) {
        if (insertError.code === '23505') {
          setFormError('That slot was just taken');
          await onDataChanged();
        } else {
          setFormError(insertError.message);
        }
        return;
      }

      const { error: updateError } = await supabase
        .from('leads')
        .update({ status: 'booked' })
        .eq('id', selectedLeadId);

      if (updateError) {
        onError(updateError.message);
      }

      setSelectedSlot('');
      await onDataChanged();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not book appointment.');
    } finally {
      setBooking(false);
    }
  };

  const handleCancelAppointment = async (appt: Appointment) => {
    onError(null);
    setCancelingId(appt.id);
    try {
      const { error: deleteError } = await supabase
        .from('appointments')
        .delete()
        .eq('id', appt.id);

      if (deleteError) {
        onError(deleteError.message);
        return;
      }

      const { error: updateError } = await supabase
        .from('leads')
        .update({ status: 'contacted' })
        .eq('id', appt.lead_id);

      if (updateError) {
        onError(updateError.message);
      }

      await onDataChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not cancel appointment.');
    } finally {
      setCancelingId(null);
    }
  };

  const sortedAppointments = useMemo(
    () =>
      [...appointments].sort(
        (a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime()
      ),
    [appointments]
  );

  const leadsById = useMemo(() => {
    const map = new Map<string, Lead>();
    for (const lead of leads) {
      map.set(lead.id, lead);
    }
    return map;
  }, [leads]);

  return (
    <div className="space-y-6">
      {/* Book Appointment Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-slate-900">
          Book an Appointment
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          30-minute clinic slots from 10:00 AM to 5:00 PM (1:00 PM – 2:00 PM lunch block).
        </p>

        {formError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {formError}
          </div>
        )}

        {openLeads.length === 0 ? (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            No open leads available to book. Add a new lead in the Leads tab first.
          </div>
        ) : (
          <form onSubmit={handleConfirmBooking} className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="appt-lead" className="block text-xs font-medium text-slate-700">
                  Open Lead
                </label>
                <select
                  id="appt-lead"
                  value={selectedLeadId}
                  onChange={(e) => setSelectedLeadId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {openLeads.map((lead) => (
                    <option key={lead.id} value={lead.id}>
                      {lead.name} ({lead.phone}) — {lead.treatment}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="appt-date" className="block text-xs font-medium text-slate-700">
                  Appointment Date
                </label>
                <input
                  id="appt-date"
                  type="date"
                  min={todayStr}
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedSlot('');
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700">
                Select 30-Minute Time Slot
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {CLINIC_SLOTS.map((slot) => {
                  const slotMs = selectedDate
                    ? buildSlotDate(selectedDate, slot.value).getTime()
                    : 0;
                  const isTaken = selectedDate ? bookedTimestamps.has(slotMs) : false;
                  const isDisabled = slot.blocked || isTaken;
                  const isSelected = selectedSlot === slot.value && !isDisabled;

                  return (
                    <button
                      key={slot.value}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => setSelectedSlot(slot.value)}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                        isDisabled
                          ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                          : isSelected
                          ? 'border-blue-600 bg-blue-600 text-white shadow-xs cursor-pointer'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 cursor-pointer'
                      }`}
                    >
                      <span className="block tabular-nums">{slot.label}</span>
                      {slot.blocked && (
                        <span className="block text-[10px] font-normal text-slate-400">
                          Lunch
                        </span>
                      )}
                      {!slot.blocked && isTaken && (
                        <span className="block text-[10px] font-normal text-slate-400">
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={booking || !selectedSlot}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {booking && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>Confirm Appointment</span>
            </button>
          </form>
        )}
      </div>

      {/* Scheduled Appointments List */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Booked Appointments ({sortedAppointments.length})
          </h2>
        </div>

        {sortedAppointments.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-slate-500">
            No appointments scheduled yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sortedAppointments.map((appt) => {
              const lead = leadsById.get(appt.lead_id);
              const startsAt = new Date(appt.starts_at);
              const dateLabel = startsAt.toLocaleDateString(undefined, {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });
              const timeLabel = startsAt.toLocaleTimeString(undefined, {
                hour: 'numeric',
                minute: '2-digit',
              });

              return (
                <div
                  key={appt.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-blue-700">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dateLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{timeLabel}</span>
                      </span>
                    </div>
                    <p className="font-display text-sm font-semibold text-slate-900">
                      {lead ? lead.name : 'Patient'}
                    </p>
                    {lead && (
                      <p className="text-xs text-slate-500">
                        <span className="font-mono text-slate-700">{lead.phone}</span> · {lead.treatment}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={cancelingId === appt.id}
                    onClick={() => handleCancelAppointment(appt)}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60 shrink-0 cursor-pointer"
                  >
                    {cancelingId === appt.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Cancel</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
