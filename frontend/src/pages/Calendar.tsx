// @ts-nocheck
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const CalendarView = () => {
    const appointments = [
        { id: 1, time: '09:00', patient: 'Marie Dupont', type: 'Consultation', duration: '30 min', status: 'confirmé' },
        { id: 2, time: '10:00', patient: 'Jean Martin', type: 'Suivi', duration: '45 min', status: 'confirmé' },
        { id: 3, time: '11:30', patient: 'Sophie Bernard', type: 'Première visite', duration: '1h', status: 'en_attente' },
        { id: 4, time: '14:00', patient: 'Lucas Petit', type: 'Urgence', duration: '30 min', status: 'urgent' }
    ];
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Calendrier</h1>
                    <p className="text-gray-400 mt-1">Lundi 22 Décembre 2025</p>
                </div>
                <Button icon={Plus}>Nouveau RDV</Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Planning journalier */}
                <Card className="lg:col-span-2 p-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Planning du jour</h3>
                    <div className="space-y-3">
                        {appointments.map((apt) => (
                            <div key={apt.id} className={`p-4 rounded-lg border-l-4 ${apt.status === 'urgent' ? 'border-red-500 bg-red-500/10' :
                                    apt.status === 'confirmé' ? 'border-green-500 bg-green-500/10' :
                                        'border-orange-500 bg-orange-500/10'
                                }`}>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-white font-semibold">{apt.time}</span>
                                            <Badge variant={
                                                apt.status === 'urgent' ? 'danger' :
                                                    apt.status === 'confirmé' ? 'success' : 'warning'
                                            }>
                                                {apt.status}
                                            </Badge>
                                        </div>
                                        <p className="text-white font-medium">{apt.patient}</p>
                                        <p className="text-gray-400 text-sm mt-1">{apt.type} • {apt.duration}</p>
                                    </div>
                                    <Button size="sm" variant="outline">Détails</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
                {/* Mini calendrier */}
                <Card className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Décembre 2025</h3>
                    <div className="grid grid-cols-7 gap-2 text-center">
                        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => (
                            <div key={i} className="text-gray-400 text-sm font-medium">{day}</div>
                        ))}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                            <button
                                key={day}
                                className={`h-8 w-8 rounded-lg text-sm ${day === 22
                                        ? 'bg-purple-600 text-white font-bold'
                                        : 'text-gray-300 hover:bg-gray-800'
                                    }`}
                            >
                                {day}
                            </button>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
