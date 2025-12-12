import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function GlassPanel({ children, className, hover = false }) {
    return (
        <div
            className={twMerge(
                clsx(
                    'backdrop-blur-md bg-blueprint-card/60 border border-white/10 rounded-2xl shadow-xl',
                    'transition-all duration-300',
                    hover && 'hover:bg-blueprint-card/80 hover:border-blueprint-accent/30 hover:shadow-2xl hover:-translate-y-1',
                    className
                )
            )}
        >
            {children}
        </div>
    );
}
