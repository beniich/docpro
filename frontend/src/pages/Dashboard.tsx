import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Cabinet {
    _id: string;
    name: string;
}

interface Patient {
    _id?: string;
    name: string;
    specialty: string;
}

function Dashboard() {
    const [cabinets, setCabinets] = useState<Cabinet[]>([]);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [selectedCabinetId, setSelectedCabinetId] = useState<string>('');
    const [newPatientName, setNewPatientName] = useState('');
    const [settings, setSettings] = useState({ name: 'Ma Clinique' });
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch cabinets on load
        axios.get('/api/cabinets')
            .then(res => {
                setCabinets(res.data);
                if (res.data.length > 0) {
                    setSelectedCabinetId(res.data[0]._id);
                    setSettings({ name: res.data[0].name });
                }
            })
            .catch(err => console.error("Error fetching cabinets:", err));
    }, []);

    useEffect(() => {
        if (selectedCabinetId) {
            fetchPatients();
        }
    }, [selectedCabinetId]);

    const fetchPatients = () => {
        axios.get(`/api/patients?cabinet_id=${selectedCabinetId}`)
            .then(res => setPatients(res.data))
            .catch(err => console.error("Error fetching patients:", err));
    };

    const createCabinet = () => {
        const name = prompt("Nom du nouveau cabinet ?");
        if (name) {
            axios.post('/api/cabinets', { name, profile: { theme: 'default' } })
                .then(res => {
                    setCabinets([...cabinets, res.data]);
                    setSelectedCabinetId(res.data._id);
                });
        }
    };

    const addPatient = () => {
        if (!newPatientName) return;
        axios.post('/api/patients', {
            name: newPatientName,
            cabinet_id: selectedCabinetId,
            specialty: 'General'
        })
            .then(() => {
                setNewPatientName('');
                fetchPatients();
            });
    };

    const exportToSheets = () => {
        axios.post('/api/export-sheets', { cabinet_id: selectedCabinetId, rows: patients })
            .then(() => alert('Export vers Google Sheets simulé avec succès !'));
    };

    const handleCheckout = () => {
        navigate('/checkout');
    };

    return (
        <div className="min-h-screen p-8 bg-background text-foreground transition-colors duration-500">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-8 border-b border-primary pb-4">
                    <h1 className="text-4xl font-bold text-primary">{settings.name}</h1>
                    <div className="flex gap-4 items-center">
                        <select
                            value={selectedCabinetId}
                            onChange={(e) => setSelectedCabinetId(e.target.value)}
                            className="p-2 rounded border border-accent bg-white text-black"
                        >
                            {cabinets.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                        <button onClick={createCabinet} className="text-sm underline">Nouveau Cabinet</button>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <section className="bg-white bg-opacity-50 p-6 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-semibold mb-4 text-purple-900">Gestion Patients</h2>
                        <div className="flex gap-2 mb-4">
                            <input
                                value={newPatientName}
                                onChange={(e) => setNewPatientName(e.target.value)}
                                placeholder="Nom du patient"
                                className="flex-1 p-2 rounded border border-gray-300"
                            />
                            <button
                                onClick={addPatient}
                                className="bg-primary text-white px-4 py-2 rounded hover:bg-opacity-80"
                            >
                                Ajouter
                            </button>
                        </div>
                        <ul className="space-y-2">
                            {patients.map((p) => (
                                <li key={p._id} className="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                                    <span>{p.name} <span className="text-xs text-gray-500">({p.specialty})</span></span>
                                </li>
                            ))}
                            {patients.length === 0 && <li className="text-gray-500 italic">Aucun patient pour ce cabinet.</li>}
                        </ul>
                    </section>

                    <section className="space-y-6">
                        <div className="bg-white bg-opacity-50 p-6 rounded-xl shadow-sm">
                            <h2 className="text-2xl font-semibold mb-4 text-purple-900">Services Basic (Inclus)</h2>
                            <ul className="list-disc list-inside text-sm space-y-1">
                                <li>Agenda sur mesure</li>
                                <li>Rappel RDV par Email</li>
                                <li>Import Base Clients</li>
                                <li>Assistance & Formation</li>
                            </ul>
                            <button
                                onClick={exportToSheets}
                                className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                            >
                                Exporter vers Google Sheets
                            </button>
                        </div>

                        <div className="bg-white bg-opacity-50 p-6 rounded-xl shadow-sm border-2 border-accent">
                            <h2 className="text-2xl font-semibold mb-2 text-purple-900">Add-ons</h2>
                            <p className="text-sm mb-4">Fonctionnalités premium (SMS, etc.)</p>
                            <button
                                onClick={handleCheckout}
                                className="w-full bg-accent text-white py-2 rounded hover:brightness-110 font-bold"
                            >
                                Acheter Credits SMS (Stripe)
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
