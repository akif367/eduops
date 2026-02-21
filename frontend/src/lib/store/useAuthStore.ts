import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Role = 'super_admin' | 'admin' | 'instructor' | 'student' | 'finance';

interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
    role: Role;
    organizationId?: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    accessToken: string | null;
    login: (user: User, token: string) => void;
    logout: () => void;
    setLoading: (isLoading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            accessToken: null,

            login: (user, token) =>
                set({
                    user,
                    accessToken: token,
                    isAuthenticated: true,
                    isLoading: false,
                }),

            logout: () =>
                set({
                    user: null,
                    accessToken: null,
                    isAuthenticated: false,
                    isLoading: false,
                }),

            setLoading: (isLoading) => set({ isLoading }),
        }),
        {
            name: 'auth-storage', // localStorage key
            partialize: (state) => ({ accessToken: state.accessToken, user: state.user }), // only persist token and user info
        }
    )
);
