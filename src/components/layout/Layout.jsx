import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

export function Layout({ children }) {
    return (
        <div className="min-h-screen bg-blueprint-bg text-blueprint-text font-sans selection:bg-blueprint-primary/30">
            <Sidebar />
            <main className="pl-20 lg:pl-64 min-h-screen transition-all duration-300">
                <TopHeader />
                <div className="max-w-7xl mx-auto p-6 lg:p-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
