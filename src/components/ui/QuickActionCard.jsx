import { GlassPanel } from './GlassPanel';
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';

// eslint-disable-next-line no-unused-vars
export function QuickActionCard({ title, description, icon: Icon, to, color = "blue" }) {
    const colorClasses = {
        blue: "from-blue-500/10 to-blue-500/5 border-blue-500/20 hover:border-blue-500/40",
        green: "from-green-500/10 to-green-500/5 border-green-500/20 hover:border-green-500/40",
        purple: "from-purple-500/10 to-purple-500/5 border-purple-500/20 hover:border-purple-500/40",
        orange: "from-orange-500/10 to-orange-500/5 border-orange-500/20 hover:border-orange-500/40",
    };

    const iconColors = {
        blue: "text-blue-400",
        green: "text-green-400",
        purple: "text-purple-400",
        orange: "text-orange-400",
    };

    return (
        <Link to={to}>
            <GlassPanel className={`p-6 bg-gradient-to-br ${colorClasses[color]} cursor-pointer group`} hover>
                <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-white/5 ${iconColors[color]}`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <ArrowRightIcon className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400">{description}</p>
            </GlassPanel>
        </Link>
    );
}
