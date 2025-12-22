// @ts-nocheck
import { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const PatientsView = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const patients = [
        { id: 1, name: 'Marie Dupont', age: 34, lastVisit: '15/12/2025', status: 'Actif', phone: '06 12 34 56 78' },
        { id: 2, name: 'Jean Martin', age: 45, lastVisit: '20/12/2025', status: 'Actif', phone: '06 23 45 67 89' },
        { id: 3, name: 'Sophie Bernard', age: 28, lastVisit: '10/11/2025', status: 'Inactif', phone: '06 34 56 78 90' },
        { id: 4, name: 'Lucas Petit', age: 52, lastVisit: '22/12/2025', status: 'Actif', phone: '06 45 67 89 01' }
    ];

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Patients</h1>
                    <p className="text-gray-400 mt-1">{filteredPatients.length} patients au total</p>
                </div>
                <Button icon={Plus}>Nouveau patient</Button>
            </div>
            {/* Barre de recherche */}
            <Card className="p-4">
                <div className="flex items-center gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Rechercher un patient..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                    </div>
                    <Button variant="outline" icon={Filter}>Filtrer</Button>
                </div>
            </Card>
            {/* Tableau des patients */}
            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-900/50 border-b border-gray-800">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Nom</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Âge</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Téléphone</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Dernière visite</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Statut</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {filteredPatients.map((patient) => (
                                <tr key={patient.id} className="hover:bg-gray-800/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                                                <span className="text-white font-medium">{patient.name.charAt(0)}</span>
                                            </div>
                                            <span className="text-white font-medium">{patient.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-300">{patient.age} ans</td>
                                    <td className="px-6 py-4 text-gray-300">{patient.phone}</td>
                                    <td className="px-6 py-4 text-gray-300">{patient.lastVisit}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={patient.status === 'Actif' ? 'success' : 'default'}>
                                            {patient.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Button size="sm" variant="outline">Voir détails</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
