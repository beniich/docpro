function Checkout() {
    const handleStripe = () => {
        // Redirection Stripe mock
        alert("Redirection vers Stripe Checkout (Simulé)");
        // window.location.href = 'https://stripe.com/checkout'; 
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background">
            <div className="bg-white p-8 rounded-xl shadow-2xl text-center">
                <h1 className="text-3xl font-bold mb-4 text-primary">Paiement Sécurisé</h1>
                <p className="mb-8 text-gray-600">Achat de 500 SMS de rappel</p>
                <button
                    onClick={handleStripe}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition"
                >
                    Payer 10.00€ via Stripe
                </button>
                <p className="mt-4 text-xs text-gray-400">Paiement sécurisé par SSL</p>
                <a href="/dashboard" className="block mt-6 text-primary underline">Retour au Dashboard</a>
            </div>
        </div>
    );
}

export default Checkout;
