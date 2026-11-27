import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import { useCurrentUrl } from '@/hooks/use-current-url';

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
}

export default function NavLink({ href, children, className }: NavLinkProps) {
    const { isCurrentUrl } = useCurrentUrl();
    const isActive = isCurrentUrl(href);

    return (
        <Link
            href={href}
            className={cn(
                'relative py-1 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-200',
                isActive
                    ? 'text-neutral-950 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-900',
                className
            )}
        >
            {children}
            {isActive && (
                <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-neutral-950 rounded-full animate-in fade-in duration-300" />
            )}
        </Link>
    );
}
