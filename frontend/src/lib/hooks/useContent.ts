import { useMutation, useQuery } from '@tanstack/react-query';
import api from '../api/axios';

// --- Types ---
export interface CreateCourseData {
    title: string;
    description?: string;
    thumbnail_url?: string;
    price?: number;
    organization_id?: string;
    instructor_id?: string;
}

// --- Hooks ---
export const useCreateCourse = () => {
    return useMutation({
        mutationFn: async (data: CreateCourseData) => {
            const response = await api.post('/content/courses', data);
            return response.data;
        },
    });
};

export const useGetCourses = () => {
    return useQuery({
        queryKey: ['courses'],
        queryFn: async () => {
            const response = await api.get('/content/courses');
            return response.data;
        }
    });
};
