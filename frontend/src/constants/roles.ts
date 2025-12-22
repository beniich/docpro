export const ROLES = {
    PATIENT: 'patient',
    DOCTOR: 'doctor',
    ADMIN: 'admin',
    SUPER_ADMIN: 'super_admin'
} as const;

export type UserRole = typeof ROLES[keyof typeof ROLES];
