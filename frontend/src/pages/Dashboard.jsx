import { useEffect, useState } from 'react';
import { getStats, getExpenses } from '../services/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Activity } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [recentExpenses, setRecentExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [statsRes, expensesRes] = await Promise.all([getStats(), getExpenses()]);
                setStats(statsRes.data);
                setRecentExpenses(expensesRes.data.expenses.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;

    const categoryData = stats?.by_category
        ? Object.entries(stats.by_category).map(([name, value]) => ({ name, value }))
        : [];

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                {/* Stat Cards */}
                <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Spending</p>
                        <h3 className="text-3xl font-bold text-slate-800 dark:text-white mt-1">₹{stats?.total?.toLocaleString()}</h3>
                    </div>
                    <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400">
                        <DollarSign size={24} />
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Transactions</p>
                        <h3 className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{stats?.count}</h3>
                    </div>
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                        <Activity size={24} />
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Average / Txn</p>
                        <h3 className="text-3xl font-bold text-slate-800 dark:text-white mt-1">
                            ₹{stats?.count ? Math.round(stats.total / stats.count).toLocaleString() : 0}
                        </h3>
                    </div>
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-600 dark:text-emerald-400">
                        <TrendingUp size={24} />
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-6 rounded-2xl"
                >
                    <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Spending by Category</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 justify-center">
                        {categoryData.map((entry, index) => (
                            <div key={entry.name} className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Recent Transactions */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-6 rounded-2xl"
                >
                    <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Recent Transactions</h3>
                    <div className="space-y-4">
                        {recentExpenses.length === 0 ? (
                            <p className="text-slate-500 text-center py-8">No transactions yet.</p>
                        ) : (
                            recentExpenses.map((expense) => (
                                <div key={expense.id} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-lg">
                                            {/* Simple icon logic based on category could be added here */}
                                            💸
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-800 dark:text-slate-200">{expense.description}</p>
                                            <p className="text-xs text-slate-500">{expense.category} • {expense.date}</p>
                                        </div>
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                                        -₹{expense.amount.toLocaleString()}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
