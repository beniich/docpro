import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Configuration du filtre de routes
export const config = {
  matcher: ['/dashboard/:path*'],
};

export function middleware(request: NextRequest) {
  // Simuler la récupération de la session (depuis un cookie par exemple)
  const session = request.cookies.get('session');
  
  // 1. Redirection vers login si pas de session
  if (!session) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Vérifier le statut de l'abonnement
  // Pour le test, on peut simuler avec un cookie 'subscription_status'
  const subscriptionStatus = request.cookies.get('subscription_status')?.value;

  if (subscriptionStatus !== 'ACTIVE') {
    // Redirection vers le pricing avec un paramètre pour afficher le paywall modal
    const pricingUrl = new URL('/pricing', request.url);
    pricingUrl.searchParams.set('showPaywall', 'true');
    return NextResponse.redirect(pricingUrl);
  }

  return NextResponse.next();
}
