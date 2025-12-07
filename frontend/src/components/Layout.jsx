import { Outlet, Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { LayoutDashboard, PlusCircle, List } from 'lucide-react';

export default function Layout() {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Overview', icon: LayoutDashboard },
        { path: '/expenses', label: 'Expenses', icon: List },
        { path: '/add', label: 'Add New', icon: PlusCircle },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans transition-colors duration-200">
            {/* Navbar */}
            <nav className="glass-panel sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-primary dark:text-blue-400">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">
                                FinTrack
                            </span>
                        </Link>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex gap-4">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${isActive
                                                    ? 'bg-primary/10 text-primary dark:bg-blue-500/20 dark:text-blue-300'
                                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                }`}
                                        >
                                            <Icon size={18} />
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </div>
                            <ThemeToggle />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
                <Outlet />
            </main>

            {/* Mobile Nav */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-slate-200 dark:border-slate-800 p-4 flex justify-around">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center gap-1 text-xs ${isActive ? 'text-primary dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
                                }`}
                        >
                            <Icon size={24} />
                            {item.label}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
