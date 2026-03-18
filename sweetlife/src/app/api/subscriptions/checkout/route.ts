import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // Simuler la création d'une session Stripe Checkout
  // Dans un vrai projet, vous utiliseriez l'ID du plan envoyé dans le corps de la requête
  const { planId } = await request.json();
  
  console.log(`Création d'une session de paiement pour le plan: ${planId}`);

  // Simuler le succès du Checkout en redirigeant vers la page de succès
  // En production, Stripe redirigerait vers cette URL
  const successUrl = '/settings/billing?success=true';

  return NextResponse.json({ url: successUrl });
}
