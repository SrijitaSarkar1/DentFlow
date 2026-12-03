import { useState } from 'react';
import { CalendarCheck2, CheckCheck, Clock, MessageSquareText, TrendingUp } from 'lucide-react';
import {
  DASHBOARD_METRICS,
  InquiryStatus,
  PATIENT_INQUIRIES,
  PatientInquiry,
} from '../data/dentflowData';

const STATUS_FILTERS: { id: InquiryStatus; label: string }[] = [
  { id: 'all', label: 'All Inquiries' },
  { id: 'new', label: 'New' },
  { id: 'followup', label: 'Follow-Up' },
  { id: 'booked', label: 'Booked' },
];

export function HeroDashboard() {
  const [timeframe, setTimeframe] = useState<'week' | 'month'>('week');
  const [statusFilter, setStatusFilter] = useState<InquiryStatus>('all');
  const [selectedId, setSelectedId] = useState<string>(PATIENT_INQUIRIES[0].id);

  const metrics = DASHBOARD_METRICS[timeframe];

  const filteredInquiries = PATIENT_INQUIRIES.filter((item) =>
    statusFilter === 'all' ? true : item.status === statusFilter
  );

  const activeInquiry: PatientInquiry =
    filteredInquiries.find((item) => item.id === selectedId) ??
    filteredInquiries[0] ??
    PATIENT_INQUIRIES[0];

  const getStatusTextStyle = (status: PatientInquiry['status']) => {
    switch (status) {
      case 'booked':
        return 'text-emerald-700 font-medium';
      case 'followup':
        return 'text-amber-700 font-medium';
      case 'new':
        return 'text-blue-700 font-medium';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.10)] overflow-hidden">
      {/* Top workspace toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="font-display font-semibold text-slate-900">SmileCraft Dental Clinic</span>
          <span aria-hidden="true">·</span>
          <span>Patient Inquiry Pipeline</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Segmented Timeframe Toggle */}
          <div
            role="group"
            aria-label="Dashboard timeframe"
            className="inline-flex items-center rounded-lg bg-slate-200/70 p-0.5"
          >
            <button
              type="button"
              onClick={() => setTimeframe('week')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                timeframe === 'week'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              This Week
            </button>
            <button
              type="button"
              onClick={() => setTimeframe('month')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                timeframe === 'month'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              This Month
            </button>
          </div>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border-b border-slate-200 bg-white">
        <div className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>New Inquiries</span>
            <MessageSquareText className="h-4 w-4 text-blue-600" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {metrics.newInquiries}
          </p>
          <p className="mt-1 text-xs text-slate-500">{metrics.newInquiriesDelta}</p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Follow-Up Status</span>
            <Clock className="h-4 w-4 text-amber-600" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {metrics.followUpStatus}
          </p>
          <p className="mt-1 text-xs text-slate-500">{metrics.followUpSubtext}</p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Appointments Booked</span>
            <CalendarCheck2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {metrics.appointmentsBooked}
          </p>
          <p className="mt-1 text-xs text-slate-500">{metrics.appointmentsDelta}</p>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Conversion Rate</span>
            <TrendingUp className="h-4 w-4 text-blue-600" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {metrics.conversionRate}
          </p>
          <p className="mt-1 text-xs text-slate-500">{metrics.conversionDelta}</p>
        </div>
      </div>

      {/* Main Split: Inquiry Queue + Live WhatsApp Thread Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Lead Tracking Table */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
            <span className="text-xs font-semibold text-slate-900">Recent WhatsApp Leads</span>
            <div
              role="group"
              aria-label="Filter inquiries by status"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-0.5"
            >
              {STATUS_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredInquiries.map((inquiry) => {
              const isSelected = activeInquiry.id === inquiry.id;
              return (
                <button
                  key={inquiry.id}
                  type="button"
                  onClick={() => setSelectedId(inquiry.id)}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-slate-900">
                        {inquiry.patientName}
                      </span>
                      <span className="text-xs text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="truncate text-xs text-slate-600">{inquiry.treatment}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <span className="truncate">{inquiry.followUpStep}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                        {inquiry.receivedAt}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`block text-xs ${getStatusTextStyle(inquiry.status)}`}>
                      {inquiry.statusLabel}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs text-slate-500 tabular-nums">
                      {inquiry.appointmentSlot ?? inquiry.estimatedValue}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Automated WhatsApp Conversation Inspector */}
        <div className="lg:col-span-5 flex flex-col bg-slate-50/60">
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-3">
            <div>
              <p className="text-xs font-semibold text-slate-900">{activeInquiry.patientName}</p>
              <p className="text-xs text-slate-500">
                {activeInquiry.source} · {activeInquiry.phoneMasked}
              </p>
            </div>
            <span className={`text-xs ${getStatusTextStyle(activeInquiry.status)}`}>
              {activeInquiry.statusLabel}
            </span>
          </div>

          <div className="flex-1 space-y-3 p-4">
            {activeInquiry.messages.map((msg, idx) => {
              const isBot = msg.sender === 'dentflow';
              return (
                <div
                  key={`${activeInquiry.id}-${idx}`}
                  className={`flex flex-col ${isBot ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      isBot
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 font-mono text-[11px] tabular-nums ${
                        isBot ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      <span>{isBot ? 'DentFlow Auto-Reply' : 'Patient'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{msg.time}</span>
                      {isBot && <CheckCheck className="h-3 w-3" aria-hidden="true" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
