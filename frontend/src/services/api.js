import axios from 'axios';

const api = axios.create({
    baseURL: 'https://finance-tracker-h690.onrender.com/api', // Flask backend
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getExpenses = () => api.get('/expenses');
export const addExpense = (data) => api.post('/expenses', data);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);
export const getStats = () => api.get('/stats');

export default api;
