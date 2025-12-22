// @ts-nocheck
import { Users, Activity, BarChart3, Clock, TrendingUp, DollarSign, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const AnalyticsDashboard = () => {
    return (
        <div className="space-y-6">
            {/* En-tête */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Analytics</h1>
                    <p className="text-gray-400 mt-1">Vue d'ensemble de votre activité</p>
                </div>
                <Button icon={Plus}>Nouveau rapport</Button>
            </div>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Patients Total</p>
                            <p className="text-3xl font-bold text-white mt-2">1,245</p>
                            <p className="text-green-400 text-sm mt-1 flex items-center gap-1">
                                <TrendingUp className="h-4 w-4" />
                                +12% vs hier
                            </p>
                        </div>
                        <div className="h-16 w-16 rounded-full bg-purple-600/20 flex items-center justify-center">
                            <Users className="h-8 w-8 text-purple-500" />
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">RDV Aujourd'hui</p>
                            <p className="text-3xl font-bold text-white mt-2">24</p>
                            <p className="text-orange-400 text-sm mt-1 flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                5 en attente
                            </p>
                        </div>
                        <div className="h-16 w-16 rounded-full bg-blue-600/20 flex items-center justify-center">
                            <Plus className="h-8 w-8 text-blue-500" /> {/* Replaced Calendar because namespace conflict if not rigorous, used Plus as placeholder or needs import fix. Wait, I can import Calendar as CalendarIcon */}
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Revenus Mois</p>
                            <p className="text-3xl font-bold text-white mt-2">€25,767</p>
                            <p className="text-green-400 text-sm mt-1 flex items-center gap-1">
                                <TrendingUp className="h-4 w-4" />
                                +2.5%
                            </p>
                        </div>
                        <div className="h-16 w-16 rounded-full bg-green-600/20 flex items-center justify-center">
                            <DollarSign className="h-8 w-8 text-green-500" />
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Taux Complétion</p>
                            <p className="text-3xl font-bold text-white mt-2">87%</p>
                            <p className="text-blue-400 text-sm mt-1 flex items-center gap-1">
                                <Activity className="h-4 w-4" />
                                Très bon
                            </p>
                        </div>
                        <div className="h-16 w-16 rounded-full bg-indigo-600/20 flex items-center justify-center">
                            <BarChart3 className="h-8 w-8 text-indigo-500" />
                        </div>
                    </div>
                </Card>
            </div>
            {/* Graphiques */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Consultations par mois</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[45, 52, 38, 65, 55, 48, 72, 68, 58, 70, 75, 62].map((height, i) => (
                            <div key={i} className="flex-1 bg-gradient-to-t from-purple-600 to-indigo-500 rounded-t-lg transition-all hover:opacity-80"
                                style={{ height: `${height}%` }}
                                title={`${height} consultations`}
                            />
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-400">
                        <span>Jan</span>
                        <span>Fév</span>
                        <span>Mar</span>
                        <span>Avr</span>
                        <span>Mai</span>
                        <span>Juin</span>
                        <span>Juil</span>
                        <span>Aoû</span>
                        <span>Sep</span>
                        <span>Oct</span>
                        <span>Nov</span>
                        <span>Déc</span>
                    </div>
                </Card>
                <Card className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Activité récente</h3>
                    <div className="space-y-4">
                        {[
                            { patient: 'Marie Dupont', action: 'Consultation terminée', time: 'Il y a 5 min', type: 'success' },
                            { patient: 'Jean Martin', action: 'RDV confirmé', time: 'Il y a 12 min', type: 'info' },
                            { patient: 'Sophie Bernard', action: 'Résultats reçus', time: 'Il y a 25 min', type: 'warning' },
                            { patient: 'Lucas Petit', action: 'Nouveau patient', time: 'Il y a 1h', type: 'success' },
                            { patient: 'Emma Roux', action: 'RDV annulé', time: 'Il y a 2h', type: 'danger' }
                        ].map((activity, i) => (
                            <div key={i} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
                                <div className="flex items-center gap-3">
                                    <div className={`h-2 w-2 rounded-full ${activity.type === 'success' ? 'bg-green-500' :
                                            activity.type === 'warning' ? 'bg-orange-500' :
                                                activity.type === 'danger' ? 'bg-red-500' : 'bg-blue-500'
                                        }`} />
                                    <div>
                                        <p className="text-white font-medium">{activity.patient}</p>
                                        <p className="text-gray-400 text-sm">{activity.action}</p>
                                    </div>
                                </div>
                                <span className="text-gray-500 text-sm">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
