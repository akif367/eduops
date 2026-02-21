import { useMutation, useQuery } from '@tanstack/react-query';
import api from '../api/axios';

export interface ProcessPaymentData {
    user_id: string;
    course_id: string;
    amount: number;
    payment_method: string;
    payment_details?: any;
}

export const useProcessPayment = () => {
    return useMutation({
        mutationFn: async (data: ProcessPaymentData) => {
            const response = await api.post('/finance/checkout', data);
            return response.data;
        },
    });
};

export const useGetTransactions = () => {
    return useQuery({
        queryKey: ['transactions'],
        queryFn: async () => {
            const response = await api.get('/finance/transactions');
            return response.data;
        }
    });
};
