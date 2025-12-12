import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, BoltIcon, BeakerIcon, BookOpenIcon, Cog6ToothIcon, CalculatorIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';
import { clsx } from 'clsx';

const navItems = [
    { name: 'Dashboard', path: '/', icon: HomeIcon },
    { name: 'Protocol', path: '/protocol', icon: BookOpenIcon },
    { name: 'Brain Coach', path: '/brain', icon: BoltIcon },
    { name: 'Nutrient Synergy', path: '/nutrition', icon: BeakerIcon },
    { name: 'Indian Diet', path: '/indian-diet', icon: CurrencyRupeeIcon },
    { name: 'Blueprint Tools', path: '/tools', icon: CalculatorIcon },
    { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
];

export function Sidebar() {
    const location = useLocation();

    return (
        <div className="h-screen w-20 lg:w-64 flex flex-col fixed left-0 top-0 border-r border-white/10 bg-blueprint-bg/95 backdrop-blur-xl z-50 transition-all duration-300 shadow-[5px_0_20px_rgba(0,0,0,0.3)]">
            <div className="p-6 flex items-center justify-center lg:justify-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blueprint-primary to-blueprint-accent flex items-center justify-center shadow-lg shadow-blueprint-primary/20">
                    <span className="text-xl font-bold text-white">H</span>
                </div>
                <span className="hidden lg:block text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    Heal OS
                </span>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                'flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden',
                                isActive
                                    ? 'bg-blueprint-primary/10 text-blueprint-accent'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                            )}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blueprint-accent rounded-full" />
                            )}
                            <item.icon className={clsx('w-6 h-6', isActive ? 'text-blueprint-accent' : 'group-hover:text-white')} />
                            <span className="hidden lg:block font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Bryan"
                        alt="User"
                        className="w-8 h-8 rounded-full bg-blueprint-card"
                    />
                    <div className="hidden lg:block overflow-hidden">
                        <p className="text-sm font-medium text-white truncate">User</p>
                        <p className="text-xs text-gray-500 truncate">Pro Plan</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
