'use client';

import { useMutation } from '@tanstack/react-query';
import api from '../api/axios';

export const useProcessBookImage = () => {
    return useMutation({
        mutationFn: async (base64Image: string) => {
            // API Gateway endpoint for Academic Engine
            const response = await api.post('/ai/academic-engine/process', { base64Image });
            return response.data;
        },
    });
};
