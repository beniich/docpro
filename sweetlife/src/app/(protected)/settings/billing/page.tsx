'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

export default function BillingSettings() {
  const searchParams = useSearchParams();
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setSuccess(true);
      // Simuler la mise à jour du cookie/statut d'abonnement après succès
      document.cookie = "subscription_status=ACTIVE; path=/";
      document.cookie = "session=true; path=/";
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-12 flex items-center justify-center">
      {success ? (
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl p-10 shadow-2xl border border-zinc-200 dark:border-zinc-800 text-center animate-in zoom-in duration-500">
           <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
             <CheckCircle2 size={48} />
           </div>
           <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">Paiement Réussi !</h1>
           <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
             Félicitations ! Votre abonnement est désormais actif. Vous avez désormais accès à l&apos;ensemble du dashboard avec vos propres données.
           </p>
           <button 
             onClick={() => window.location.href = '/dashboard'}
             className="mt-10 w-full rounded-2xl bg-indigo-600 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-xl active:scale-95 shadow-indigo-500/30"
             aria-label="Fermer"
        >
             Accéder à mon Dashboard →
           </button>
        </div>
      ) : (
        <div className="max-w-md w-full text-center">
           <h1 className="text-3xl font-bold dark:text-white">Paramètres de facturation</h1>
           <p className="mt-2 text-zinc-500">Gérez vos abonnements et factures ici.</p>
        </div>
      )}
    </div>
  );
}
