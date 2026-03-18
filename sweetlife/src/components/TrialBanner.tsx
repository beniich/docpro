'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';

interface TrialBannerProps {
  daysLeft: number;
}

const TrialBanner: React.FC<TrialBannerProps> = ({ daysLeft }) => {
  return (
    <div className="bg-indigo-600 px-4 py-2 text-white flex items-center justify-center gap-4 text-sm font-semibold tracking-tight shadow-md">
      <AlertCircle size={18} />
      <span>Il vous reste {daysLeft} jours d'essai gratuit. Débloquez l'accès complet pour ne pas perdre vos données.</span>
      <button 
        onClick={() => window.location.href = '/pricing'}
        className="ml-4 rounded-full bg-white px-4 py-1 text-indigo-600 transition-all hover:bg-zinc-100 active:scale-95"
      >
        Mettre à jour
      </button>
    </div>
  );
};

export default TrialBanner;
