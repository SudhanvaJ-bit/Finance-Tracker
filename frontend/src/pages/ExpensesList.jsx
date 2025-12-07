import { useEffect, useState } from 'react';
import { getExpenses, deleteExpense } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Search, Filter } from 'lucide-react';

export default function ExpensesList() {
    const [expenses, setExpenses] = useState([]);
    const [filteredExpenses, setFilteredExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');

    useEffect(() => {
        loadExpenses();
    }, []);

    useEffect(() => {
        let result = expenses;
        if (categoryFilter !== 'All') {
            result = result.filter(e => e.category === categoryFilter);
        }
        if (searchTerm) {
            result = result.filter(e =>
                e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                e.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        setFilteredExpenses(result);
    }, [searchTerm, categoryFilter, expenses]);

    const loadExpenses = async () => {
        try {
            const res = await getExpenses();
            setExpenses(res.data.expenses);
            setFilteredExpenses(res.data.expenses);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this expense?")) return;
        try {
            await deleteExpense(id);
            setExpenses(prev => prev.filter(e => e.id !== id));
        } catch (err) {
            console.error(err);
            alert("Failed to delete");
        }
    };

    const categories = ['All', ...new Set(expenses.map(e => e.category))];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Expense History</h2>

                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search expenses..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select
                        className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none"
                        value={categoryFilter}
                        onChange={e => setCategoryFilter(e.target.value)}
                    >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div></div>
            ) : (
                <div className="glass-panel rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                                <tr>
                                    <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Date</th>
                                    <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Category</th>
                                    <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Description</th>
                                    <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm text-right">Amount</th>
                                    <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                <AnimatePresence>
                                    {filteredExpenses.map((expense) => (
                                        <motion.tr
                                            key={expense.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-slate-600 dark:text-slate-400 text-sm whitespace-nowrap">{expense.date}</td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-800">
                                                    {expense.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-800 dark:text-slate-200 text-sm">{expense.description}</td>
                                            <td className="px-6 py-4 text-slate-800 dark:text-slate-200 font-medium text-sm text-right">₹{expense.amount.toLocaleString()}</td>
                                            <td className="px-6 py-4 text-center">
                                                <button
                                                    onClick={() => handleDelete(expense.id)}
                                                    className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                    {filteredExpenses.length === 0 && (
                        <div className="p-12 text-center text-slate-500">
                            No expenses found.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
