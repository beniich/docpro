import React from 'react';
import PaywallOverlay from '@/components/PaywallOverlay';
import { Users, Calendar, Wallet, ReceiptText, LayoutDashboard } from 'lucide-react';

export default function DemoDashboard() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-500/30">
              <LayoutDashboard size={24} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Dashboard Démo</h1>
          </div>
          <div className="bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full px-4 py-1 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-sm font-medium text-indigo-700 dark:text-indigo-400">Mode Aperçu Démo</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Patients" value="124" trend="+12%" icon={<Users className="text-indigo-600" />} blurred />
          <StatCard title="Agenda" value="12" trend="+3" icon={<Calendar className="text-indigo-600" />} blurred />
          <StatCard title="Revenus" value="1,240 €" trend="+5%" icon={<Wallet className="text-indigo-600" />} blurred />
          <StatCard title="Factures" value="8" trend="+2" icon={<ReceiptText className="text-indigo-600" />} blurred />
        </div>

        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-xl font-bold dark:text-white">Prochains rendez-vous</h2>
            <ul className="space-y-4">
              <AppointmentItem patient="Jean Dupont" time="10:00" type="Consultation" blurred />
              <AppointmentItem patient="Marie Curie" time="11:30" type="Suivi" blurred />
              <AppointmentItem patient="Albert Einstein" time="14:15" type="Examen" blurred />
            </ul>
            <PaywallOverlay sectionName="agenda" />
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-xl font-bold dark:text-white">Dernières factures</h2>
            <ul className="space-y-4">
              <InvoiceItem id="#FAC-001" patient="Jean Dupont" amount="50 €" status="Payée" blurred />
              <InvoiceItem id="#FAC-002" patient="Marie Curie" amount="30 €" status="En attente" blurred />
            </ul>
            <PaywallOverlay sectionName="factures" />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon, blurred }: any) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-800">
          {icon}
        </div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <h3 className={`text-2xl font-bold dark:text-white ${blurred ? 'blur-sm select-none' : ''}`}>
            {value}
          </h3>
          <p className="mt-1 text-sm font-medium text-emerald-600">{trend}</p>
        </div>
      </div>
    </div>
  );
}

function AppointmentItem({ patient, time, type, blurred }: any) {
  return (
    <li className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
        <span className={`text-sm font-medium dark:text-zinc-200 ${blurred ? 'blur-sm select-none' : ''}`}>{patient}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-zinc-400">{type}</span>
        <span className={`text-sm font-bold dark:text-white ${blurred ? 'blur-sm select-none' : ''}`}>{time}</span>
      </div>
    </li>
  );
}

function InvoiceItem({ id, patient, amount, status, blurred }: any) {
  return (
    <li className="flex items-center justify-between py-2">
      <div className="space-y-0.5">
        <p className={`text-sm font-medium dark:text-zinc-200 ${blurred ? 'blur-sm select-none' : ''}`}>{id} — {patient}</p>
        <p className="text-xs text-zinc-400">{status}</p>
      </div>
      <span className={`text-sm font-bold dark:text-white ${blurred ? 'blur-sm select-none' : ''}`}>{amount}</span>
    </li>
  );
}
