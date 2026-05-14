import type { AuthUser, UserRole } from '@/lib/types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const MOCK_USERS: Record<UserRole, AuthUser> = {
  customer: {
    id: 'user-customer',
    name: 'María González',
    email: 'maria.g@ejemplo.com',
    role: 'customer',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Cliente',
  },
  advisor: {
    id: 'adv-1',
    name: 'María Camila Restrepo',
    email: 'maria.restrepo@360viajes.co',
    role: 'advisor',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Maria',
  },
  admin: {
    id: 'user-admin',
    name: 'Carolina Sánchez',
    email: 'admin@360viajes.co',
    role: 'admin',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Admin',
  },
};

export async function loginAs(role: UserRole): Promise<AuthUser> {
  await delay(300);
  return MOCK_USERS[role];
}

export async function logout(): Promise<void> {
  await delay(100);
}
