'use client';

import React from 'react';
import { Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PaywallOverlayProps {
  sectionName: string;
}

const PaywallOverlay: React.FC<PaywallOverlayProps> = ({ sectionName }) => {
  const router = useRouter();

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm dark:bg-black/60">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
          <Lock size={24} />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Section verrouillée</h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Débloquez l'accès complet à votre {sectionName}
          </p>
        </div>
        <button
          onClick={() => router.push('/pricing?showPaywall=true')}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-indigo-700 active:scale-95"
        >
          Voir vos vraies données →
        </button>
      </div>
    </div>
  );
};

export default PaywallOverlay;
