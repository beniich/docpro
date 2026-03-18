'use client';

import React from 'react';
import { Check, X } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const plans = [
  {
    name: 'Starter',
    price: '49€',
    description: 'Parfait pour débuter votre cabinet.',
    features: ['100 Patients', 'Agenda partagé', 'Facturation de base'],
    buttonText: 'Choisir Starter',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '129€',
    description: 'La solution complète pour les praticiens établis.',
    features: ['Patients Illimités', 'Agenda & Rappels SMS', 'Facturation avancée', 'Téléconsultation'],
    buttonText: 'Choisir Pro',
    highlight: true,
  },
  {
    name: 'Clinique',
    price: '399€',
    description: 'Conçu pour les centres de soins et cliniques.',
    features: ['Multi-praticiens', 'Gestion de stocks', 'Statistiques avancées', 'Support Prioritaire'],
    buttonText: 'Contacter la Clinique',
    highlight: false,
  },
];

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-zinc-50 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <button
          onClick={onClose}
          title="Fermer"
          className="absolute right-6 top-6 rounded-full bg-zinc-200 p-2 text-zinc-500 transition-colors hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
        >
          <X size={20} />
        </button>

        <div className="p-8 sm:p-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            Choisissez votre forfait
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 font-medium">
            Débloquez la puissance de Doctic aujourd'hui.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-8 text-left shadow-sm transition-all hover:shadow-xl ${
                  plan.highlight
                    ? 'border-indigo-600 bg-white ring-2 ring-indigo-600 dark:bg-zinc-800'
                    : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-800'
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                    Recommandé
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-black dark:text-white tracking-tight">{plan.name}</h3>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{plan.description}</p>
                </div>
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-black dark:text-white">{plan.price}</span>
                  <span className="text-sm font-semibold text-zinc-500">/ mois</span>
                </div>
                <ul className="mb-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 shrink-0 text-indigo-600 font-bold" />
                      <span className="text-sm text-zinc-600 dark:text-zinc-300 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full rounded-xl py-3 text-sm font-bold transition-all active:scale-95 ${
                    plan.highlight
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200'
                  }`}
                  onClick={() => {
                    // Stripe logic would go here
                    window.location.href = '#';
                  }}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;
