import React from 'react';
import { Users, Calendar, Wallet, ReceiptText, LayoutDashboard } from 'lucide-react';

export default function RealDashboard() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-500/30">
              <LayoutDashboard size={24} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Votre Dashboard</h1>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full px-4 py-1 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Compte Actif (Pro)</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Patients" value="1,280" trend="+15%" icon={<Users className="text-indigo-600" />} />
          <StatCard title="Agenda" value="45" trend="+12" icon={<Calendar className="text-indigo-600" />} />
          <StatCard title="Revenus Mensuels" value="12,450 €" trend="+8%" icon={<Wallet className="text-indigo-600" />} />
          <StatCard title="Factures en attente" value="3" trend="-2" icon={<ReceiptText className="text-indigo-600" />} />
        </div>

        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-xl font-bold dark:text-white">Vos rendez-vous du jour</h2>
            <ul className="space-y-4">
              <AppointmentItem patient="Sophie Martin" time="09:00" type="Consultation" />
              <AppointmentItem patient="Thomas Bernard" time="10:30" type="Suivi" />
              <AppointmentItem patient="Camille Robert" time="14:00" type="Urgence" />
              <AppointmentItem patient="Lucas Petit" time="15:30" type="Consultation" />
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-xl font-bold dark:text-white">Facturation récente</h2>
            <ul className="space-y-4">
              <InvoiceItem id="#FAC-2026-001" patient="Sophie Martin" amount="50 €" status="Payée" />
              <InvoiceItem id="#FAC-2026-002" patient="Thomas Bernard" amount="30 €" status="Payée" />
              <InvoiceItem id="#FAC-2026-003" patient="Camille Robert" amount="120 €" status="En attente" />
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon }: any) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 transition-all hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-800">
          {icon}
        </div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <h3 className="text-2xl font-bold dark:text-white">{value}</h3>
          <p className="mt-1 text-sm font-medium text-emerald-600">{trend}</p>
        </div>
      </div>
    </div>
  );
}

function AppointmentItem({ patient, time, type }: any) {
  return (
    <li className="flex items-center justify-between py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-2 rounded-lg transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
        <span className="text-sm font-medium dark:text-zinc-200">{patient}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-zinc-400 font-medium">{type}</span>
        <span className="text-sm font-bold dark:text-white">{time}</span>
      </div>
    </li>
  );
}

function InvoiceItem({ id, patient, amount, status }: any) {
    const isPaid = status === 'Payée';
  return (
    <li className="flex items-center justify-between py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-2 rounded-lg transition-colors cursor-pointer">
      <div className="space-y-0.5">
        <p className="text-sm font-medium dark:text-zinc-200">{id} — {patient}</p>
        <p className={`text-xs font-semibold ${isPaid ? 'text-emerald-500' : 'text-amber-500'}`}>{status}</p>
      </div>
      <span className="text-sm font-bold dark:text-white">{amount}</span>
    </li>
  );
}
