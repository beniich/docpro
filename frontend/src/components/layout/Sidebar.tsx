import { useState } from 'react';
import {
    Calendar, Users, Activity, BarChart3, MessageSquare, Settings,
    ChevronDown, ChevronRight, LayoutDashboard, FileText, BookOpen,
    HelpCircle, Shield, DollarSign, User, LogOut
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROLES, type UserRole } from '../../constants/roles';
import { Button } from '../ui/Button';

interface SidebarProps {
    userRole: UserRole;
    onLogout: () => void;
}

interface NavItem {
    icon: LucideIcon;
    label: string;
    path: string;
    badge?: number;
}

interface NavSection {
    title: string;
    items: NavItem[];
}

export const Sidebar = ({ userRole, onLogout }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({ PRINCIPAUX: true });

    const navigationByRole: Record<string, NavSection[]> = {
        [ROLES.DOCTOR]: [
            {
                title: 'PRINCIPAUX',
                items: [
                    { icon: LayoutDashboard, label: 'Aperçu', path: '/' },
                    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
                    { icon: Users, label: 'Patients', path: '/patients' },
                    { icon: Calendar, label: 'Calendrier', path: '/calendar' },
                    { icon: FileText, label: 'Dossiers', path: '/records' },
                    { icon: Activity, label: 'Consultations', path: '/consultations' },
                    { icon: MessageSquare, label: 'Messages', path: '/messages', badge: 3 },
                    { icon: BookOpen, label: 'Bibliothèque', path: '/library' }
                ]
            },
            {
                title: 'AIDE',
                items: [
                    { icon: HelpCircle, label: 'Aide', path: '/help' },
                    { icon: Settings, label: 'Paramètres', path: '/settings' }
                ]
            }
        ],
        [ROLES.ADMIN]: [
            {
                title: 'ADMINISTRATION',
                items: [
                    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
                    { icon: Users, label: 'Utilisateurs', path: '/users' },
                    { icon: Shield, label: 'Permissions', path: '/permissions' },
                    { icon: DollarSign, label: 'Facturation', path: '/billing' },
                    { icon: BarChart3, label: 'Rapports', path: '/reports' }
                ]
            }
        ],
        [ROLES.PATIENT]: [
            {
                title: 'MON ESPACE',
                items: [
                    { icon: Calendar, label: 'Mes RDV', path: '/appointments' },
                    { icon: FileText, label: 'Mon Dossier', path: '/medical-record' },
                    { icon: MessageSquare, label: 'Messages', path: '/messages' },
                    { icon: User, label: 'Mon Profil', path: '/profile' }
                ]
            }
        ]
    };

    // Safe fallback if role not found
    const navigation = navigationByRole[userRole] || navigationByRole[ROLES.DOCTOR];

    const handleNavigate = (path: string) => {
        navigate(path);
    };

    const toggleSection = (title: string) => {
        setOpenSections(prev => ({ ...prev, [title]: !prev[title] }));
    };

    return (
        <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-950 text-gray-200 border-r border-gray-800">
            {/* Header */}
            <div className="flex h-16 items-center border-b border-gray-800 px-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                        <span className="text-xl font-bold text-white">D</span>
                    </div>
                    <div>
                        <span className="text-xl font-bold">Doctic</span>
                        <div className="text-xs text-gray-400 capitalize">{userRole}</div>
                    </div>
                </div>
            </div>
            {/* Navigation */}
            <nav className="h-[calc(100vh-8rem)] overflow-y-auto px-3 py-4">
                {navigation.map((section) => (
                    <div key={section.title} className="mb-6">
                        <button
                            onClick={() => toggleSection(section.title)}
                            className="flex w-full items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-gray-300 transition-colors"
                        >
                            <span>{section.title}</span>
                            {openSections[section.title] ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                        {openSections[section.title] && (
                            <ul className="mt-1 space-y-1">
                                {section.items.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <li key={item.path}>
                                            <button
                                                onClick={() => handleNavigate(item.path)}
                                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                                    }`}
                                            >
                                                <item.icon className="h-5 w-5" />
                                                <span className="flex-1 text-left">{item.label}</span>
                                                {item.badge && (
                                                    <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-purple-600 px-2 text-xs font-medium text-white">
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                ))}
            </nav>
            {/* Footer - Logout */}
            <div className="absolute bottom-0 left-0 right-0 border-t border-gray-800 p-4">
                <Button variant="outline" onClick={onLogout} className="w-full" icon={LogOut}>
                    Se déconnecter
                </Button>
            </div>
        </aside>
    );
};
