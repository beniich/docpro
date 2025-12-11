import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AuthPage() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleGoogleLogin = () => {
        setLoading(true);
        // Simulation OAuth
        setTimeout(() => {
            setLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
            <h1 className="text-3xl font-bold mb-8">Dentist App Login</h1>
            <button
                onClick={handleGoogleLogin}
                className="bg-primary text-white p-4 rounded-lg shadow-lg hover:bg-opacity-90 transition-all font-semibold"
                disabled={loading}
            >
                {loading ? 'Connexion en cours...' : 'Connexion via Gmail'}
            </button>
            <p className="mt-4 text-sm opacity-70">Simulation d'authentification OAuth</p>
        </div>
    );
}

export default AuthPage;
