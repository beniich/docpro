import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-black font-sans">
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-zinc-200 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-zinc-800 dark:bg-black/80 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-500/30">
            <Zap size={18} />
          </div>
          <span className="text-xl font-bold tracking-tight text-black dark:text-white uppercase italic">SweetLife</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-semibold text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-white">Connexion</Link>
          <Link
            href="/demo/dashboard"
            className="rounded-full bg-zinc-950 px-5 py-2 text-sm font-bold text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Essayer gratuitement
          </Link>
        </div>
      </nav>

      <main className="flex flex-1 flex-col items-center pt-32 pb-24">
        {/* Hero Section */}
        <section className="px-6 text-center lg:px-12">
          <div className="mx-auto max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="mb-6 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
               Version 2.0 disponible
             </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-black dark:text-white sm:text-7xl">
              La gestion médicale <br />
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">réinventée pour vous.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              SweetLife simplifie votre quotidien : patients, agenda, facturation et télésanté au même endroit. Concentrez-vous sur vos patients, nous gérons le reste.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/demo/dashboard"
                className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 text-lg font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-500/20 active:scale-95 sm:w-auto"
              >
                Commencer l&apos;essai
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                 href="/pricing"
                 className="flex h-14 w-full items-center justify-center rounded-full border border-zinc-200 px-8 text-lg font-bold text-zinc-950 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 sm:w-auto"
              >
                Voir les tarifs
              </Link>
            </div>
          </div>
        </section>

        {/* Features Preview */}
        <section className="mt-40 grid max-w-7xl grid-cols-1 gap-12 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-12">
          <div className="rounded-3xl border border-zinc-100 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
              <ShieldCheck size={32} />
            </div>
            <h3 className="mb-4 text-2xl font-bold dark:text-white">Sécurité Maximale</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Données hébergées sur des serveurs certifiés HDS. Sécurité et confidentialité garanties pour vos patients.</p>
          </div>
          <div className="rounded-3xl border border-zinc-100 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="mb-4 text-2xl font-bold dark:text-white">Inclusion Tout-en-un</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Agenda partagé, téléconsultation, facturation automatisée. Tout est inclus pour gérer votre cabinet.</p>
          </div>
          <div className="hidden rounded-3xl border border-zinc-100 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:block">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
              <Zap size={32} />
            </div>
            <h3 className="mb-4 text-2xl font-bold dark:text-white">Rapidité Éclatante</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Une interface fluide et optimisée pour ne jamais perdre de temps entre deux consultations.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
