import { useMutation } from '@tanstack/react-query';
import api from '../api/axios';
import { useAuthStore } from '../store/useAuthStore';
import { useRouter } from 'next/navigation';

export const useLogin = () => {
    const login = useAuthStore((state) => state.login);
    const router = useRouter();

    return useMutation({
        mutationFn: async (credentials: Record<string, string>) => {
            const response = await api.post('/auth/login', credentials);
            return response.data;
        },
        onSuccess: (data) => {
            login(data.user, data.access_token);
            localStorage.setItem('access_token', data.access_token);

            // Redirect based on role
            switch (data.user.role) {
                case 'admin':
                case 'super_admin':
                    router.push('/admin');
                    break;
                case 'instructor':
                    router.push('/instructor');
                    break;
                case 'student':
                    router.push('/student');
                    break;
                case 'finance':
                    router.push('/finance');
                    break;
                default:
                    router.push('/dashboard');
            }
        },
    });
};

export const useRegister = () => {
    const router = useRouter();

    return useMutation({
        mutationFn: async (userData: Record<string, string>) => {
            const response = await api.post('/auth/register', userData);
            return response.data;
        },
        onSuccess: () => {
            // Typically redirect to login after successful registration
            router.push('/login?registered=true');
        },
    });
};
