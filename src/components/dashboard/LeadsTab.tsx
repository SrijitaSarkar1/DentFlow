import { FormEvent, useState } from 'react';
import { CalendarPlus, Loader2, Plus, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Lead, LeadSource, LeadStatus } from '../../types/clinic';

interface LeadsTabProps {
  clinicId: string;
  leads: Lead[];
  onLeadsChanged: () => Promise<void>;
  onBookLead: (leadId: string) => void;
  onError: (message: string | null) => void;
}

const TREATMENTS = [
  'Consultation & Checkup',
  'Scaling & Polishing',
  'Root Canal Treatment',
  'Dental Implants',
  'Clear Aligners / Braces',
  'Teeth Whitening',
  'Tooth Extraction',
  'Crown & Bridge',
  'Pediatric Dental Care',
  'Other',
];

const SOURCES: LeadSource[] = [
  'Instagram',
  'WhatsApp',
  'Walk-in',
  'Phone call',
  'Website',
  'Referral',
];

const STATUS_BADGES: Record<LeadStatus, { label: string; className: string }> = {
  new: {
    label: 'New',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  contacted: {
    label: 'Contacted',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  booked: {
    label: 'Booked',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  lost: {
    label: 'Lost',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
  },
};

export function LeadsTab({
  clinicId,
  leads,
  onLeadsChanged,
  onBookLead,
  onError,
}: LeadsTabProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(TREATMENTS[0]);
  const [source, setSource] = useState<LeadSource>('WhatsApp');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const totalLeads = leads.length;
  const bookedLeads = leads.filter((l) => l.status === 'booked').length;
  const conversionRate =
    totalLeads === 0
      ? '0%'
      : `${((bookedLeads / totalLeads) * 100).toFixed(1).replace(/\.0$/, '')}%`;

  const handleAddLead = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    onError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digits = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setFormError('Please enter the patient name.');
      return;
    }

    if (digits.length < 10) {
      setFormError('Please enter a WhatsApp phone number with at least 10 digits.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from('leads').insert({
        clinic_id: clinicId,
        name: trimmedName,
        phone: trimmedPhone,
        treatment,
        source,
        status: 'new',
        follow_up_step: 0,
      });

      if (error) {
        setFormError(error.message);
        return;
      }

      setName('');
      setPhone('');
      setTreatment(TREATMENTS[0]);
      setSource('WhatsApp');
      await onLeadsChanged();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not add lead.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    onError(null);
    setDeletingId(leadId);
    try {
      const { error } = await supabase.from('leads').delete().eq('id', leadId);
      if (error) {
        onError(error.message);
        return;
      }
      await onLeadsChanged();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not delete lead.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Leads</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {totalLeads}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Booked</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
            {bookedLeads}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Conversion %</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-blue-600 tabular-nums">
            {conversionRate}
          </p>
        </div>
      </div>

      {/* Add a Lead Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-slate-900">
          Add a lead
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Log a patient inquiry from WhatsApp, Instagram, calls, or walk-ins.
        </p>

        {formError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleAddLead} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="lead-name" className="block text-xs font-medium text-slate-700">
              Patient Name
            </label>
            <input
              id="lead-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Patient name"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div>
            <label htmlFor="lead-phone" className="block text-xs font-medium text-slate-700">
              WhatsApp Phone
            </label>
            <input
              id="lead-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit number"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div>
            <label htmlFor="lead-treatment" className="block text-xs font-medium text-slate-700">
              Treatment
            </label>
            <select
              id="lead-treatment"
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            >
              {TREATMENTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="lead-source" className="block text-xs font-medium text-slate-700">
              Source
            </label>
            <select
              id="lead-source"
              value={source}
              onChange={(e) => setSource(e.target.value as LeadSource)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            >
              {SOURCES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Add Lead</span>
            </button>
          </div>
        </form>
      </div>

      {/* Leads List */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Patient Leads
          </h2>
        </div>

        {leads.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-slate-500">
            No leads yet. Add your first patient inquiry above.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {leads.map((lead) => {
              const badge = STATUS_BADGES[lead.status] ?? STATUS_BADGES.new;
              const isBooked = lead.status === 'booked';
              const isLost = lead.status === 'lost';
              return (
                <div
                  key={lead.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-semibold text-slate-900">
                        {lead.name}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span className="font-mono text-slate-700">{lead.phone}</span>
                      <span>·</span>
                      <span>{lead.treatment}</span>
                      <span>·</span>
                      <span>{lead.source}</span>
                      <span>·</span>
                      <span>Follow-ups sent: {lead.follow_up_step}/3</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isBooked || isLost}
                      onClick={() => onBookLead(lead.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book</span>
                    </button>

                    <button
                      type="button"
                      disabled={deletingId === lead.id}
                      onClick={() => handleDeleteLead(lead.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60 cursor-pointer"
                    >
                      {deletingId === lead.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
