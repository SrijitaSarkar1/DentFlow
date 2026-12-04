import { useCallback, useEffect, useState } from 'react';
import { Loader2, LogOut } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';
import type { Appointment, Clinic, DashboardTab, Lead } from '../../types/clinic';
import { AuthScreen, ClinicSetupScreen } from './AuthAndClinicGate';
import { LeadsTab } from './LeadsTab';
import { FollowUpsTab } from './FollowUpsTab';
import { AppointmentsTab } from './AppointmentsTab';

const TABS: { id: DashboardTab; label: string }[] = [
  { id: 'leads', label: 'Leads' },
  { id: 'follow-ups', label: 'Follow-ups' },
  { id: 'appointments', label: 'Appointments' },
];

export function ClinicDashboardApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [clinicLoading, setClinicLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<DashboardTab>('leads');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [preselectedLeadId, setPreselectedLeadId] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setGlobalError(error.message);
      }
      setSession(data.session ?? null);
      setAuthLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) {
        setClinic(null);
        setLeads([]);
        setAppointments([]);
      }
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const loadClinicForUser = useCallback(async (userId: string) => {
    setClinicLoading(true);
    setGlobalError(null);
    try {
      const { data, error } = await supabase
        .from('clinic_members')
        .select('clinic_id, clinics(name)')
        .eq('user_id', userId)
        .limit(1);

      if (error) {
        setGlobalError(error.message);
        setClinic(null);
        return;
      }

      const row = data?.[0] as
        | { clinic_id: string; clinics: { name: string } | { name: string }[] | null }
        | undefined;

      if (!row) {
        setClinic(null);
        return;
      }

      const clinicRel = Array.isArray(row.clinics) ? row.clinics[0] : row.clinics;
      setClinic({
        id: row.clinic_id,
        name: clinicRel?.name ?? 'My Dental Clinic',
      });
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Failed to load clinic membership.');
    } finally {
      setClinicLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session?.user?.id) {
      loadClinicForUser(session.user.id);
    }
  }, [session?.user?.id, loadClinicForUser]);

  const fetchClinicData = useCallback(async (clinicId: string) => {
    setDataLoading(true);
    try {
      const [leadsRes, apptsRes] = await Promise.all([
        supabase
          .from('leads')
          .select('*')
          .eq('clinic_id', clinicId)
          .order('created_at', { ascending: false }),
        supabase
          .from('appointments')
          .select('*')
          .eq('clinic_id', clinicId)
          .order('starts_at', { ascending: true }),
      ]);

      if (leadsRes.error) {
        setGlobalError(leadsRes.error.message);
      } else {
        setLeads((leadsRes.data ?? []) as Lead[]);
      }

      if (apptsRes.error) {
        setGlobalError(apptsRes.error.message);
      } else {
        setAppointments((apptsRes.data ?? []) as Appointment[]);
      }
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Failed to load clinic data.');
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    if (clinic?.id) {
      fetchClinicData(clinic.id);
    }
  }, [clinic?.id, fetchClinicData]);

  const handleLogout = async () => {
    setGlobalError(null);
    const { error } = await supabase.auth.signOut();
    if (error) {
      setGlobalError(error.message);
    }
  };

  if (authLoading || (session && clinicLoading)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-blue-600" aria-hidden="true" />
          <span>Loading DentFlow...</span>
        </div>
      </div>
    );
  }

  if (!session) {
    return <AuthScreen initialError={globalError} />;
  }

  if (!clinic) {
    return (
      <ClinicSetupScreen
        user={session.user}
        onClinicCreated={(clinicId, clinicName) => {
          setClinic({ id: clinicId, name: clinicName });
        }}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#"
              className="font-display text-lg font-bold tracking-tight text-slate-900 shrink-0"
            >
              Dent<span className="text-blue-600">Flow</span>
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="truncate font-display text-sm font-semibold text-slate-800">
              {clinic.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-slate-500">
              {session.user.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Log out</span>
            </button>
          </div>
        </div>

        {/* 3-Tab Navigation */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Dashboard tabs" className="flex gap-6 overflow-x-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 py-3 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {globalError && (
          <div
            role="alert"
            className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
          >
            <span>{globalError}</span>
            <button
              type="button"
              onClick={() => setGlobalError(null)}
              className="shrink-0 font-semibold underline hover:text-red-950 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {dataLoading && leads.length === 0 ? (
          <div className="flex items-center justify-center py-16 text-sm text-slate-500">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-blue-600" aria-hidden="true" />
            <span>Loading clinic data...</span>
          </div>
        ) : (
          <>
            {activeTab === 'leads' && (
              <LeadsTab
                clinicId={clinic.id}
                leads={leads}
                onLeadsChanged={() => fetchClinicData(clinic.id)}
                onBookLead={(leadId) => {
                  setPreselectedLeadId(leadId);
                  setActiveTab('appointments');
                }}
                onError={setGlobalError}
              />
            )}

            {activeTab === 'follow-ups' && (
              <FollowUpsTab
                clinicName={clinic.name}
                leads={leads}
                onLeadsChanged={() => fetchClinicData(clinic.id)}
                onError={setGlobalError}
              />
            )}

            {activeTab === 'appointments' && (
              <AppointmentsTab
                clinicId={clinic.id}
                leads={leads}
                appointments={appointments}
                preselectedLeadId={preselectedLeadId}
                onClearPreselectedLead={() => setPreselectedLeadId(null)}
                onDataChanged={() => fetchClinicData(clinic.id)}
                onError={setGlobalError}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
