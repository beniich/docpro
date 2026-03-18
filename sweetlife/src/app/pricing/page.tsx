'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import PricingModal from '@/components/PricingModal';

export default function PricingPage() {
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get('showPaywall') === 'true') {
      setIsModalOpen(true);
    }
  }, [searchParams]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black p-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Prêt à transformer votre cabinet ?
        </h1>
        <p className="mt-6 text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Choisissez l'abonnement qui vous convient le mieux et accédez à l'ensemble de nos outils de gestion médicale.
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-10 rounded-full bg-indigo-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg active:scale-95"
        >
          Voir les forfaits
        </button>
      </div>

      <PricingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
