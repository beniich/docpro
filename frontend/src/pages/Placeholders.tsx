import { AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';

export const MessagesView = () => (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Messages</h1>
        <Card className="p-6">
            <p className="text-gray-400">Liste des messages en attente...</p>
            {/* Ajoutez ici une liste de conversations */}
        </Card>
    </div>
);

export const MedicalRecordView = () => (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Mon Dossier Médical</h1>
        <Card className="p-6">
            <p className="text-gray-400">Historique médical, ordonnances, résultats...</p>
        </Card>
    </div>
);

export const ProfileView = () => (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Mon Profil</h1>
        <Card className="p-6">
            <p className="text-gray-400">Informations personnelles et préférences.</p>
        </Card>
    </div>
);

export const NotImplementedView = () => (
    <div className="flex items-center justify-center h-full">
        <Card className="p-12 text-center">
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Vue en développement</h2>
            <p className="text-gray-400">Cette section sera bientôt disponible.</p>
        </Card>
    </div>
);
