// @ts-nocheck
import { useState } from 'react';
import { ROLES, type UserRole } from '../constants/roles';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

interface LoginPageProps {
    onLogin: (role: UserRole) => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState(ROLES.DOCTOR);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(selectedRole as UserRole);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-black flex items-center justify-center p-4">
            <Card className="w-full max-w-md p-8 bg-gray-900/90 backdrop-blur-xl">
                <div className="text-center mb-8">
                    <div className="inline-flex h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 items-center justify-center mb-4">
                        <span className="text-3xl font-bold text-white">D</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Bienvenue sur Doctic</h1>
                    <p className="text-gray-400 mt-2">Connectez-vous à votre espace</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="text-gray-300 text-sm font-medium mb-2 block">Rôle de démonstration</label>
                        <select
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                        >
                            <option value={ROLES.DOCTOR}>Médecin</option>
                            <option value={ROLES.ADMIN}>Administrateur</option>
                            <option value={ROLES.PATIENT}>Patient</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-gray-300 text-sm font-medium mb-2 block">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="exemple@doctic.com"
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                    </div>
                    <div>
                        <label className="text-gray-300 text-sm font-medium mb-2 block">Mot de passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                    </div>
                    <Button type="submit" className="w-full py-4 text-lg">
                        Se connecter
                    </Button>
                </form>
                <div className="mt-6 text-center text-sm text-gray-400">
                    <p>Pas encore inscrit ? <a href="#" className="text-purple-400 hover:underline">Créer un compte</a></p>
                </div>
            </Card>
        </div>
    );
};
