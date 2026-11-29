import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useCurrentUrl } from '@/hooks/use-current-url';

interface NavItem {
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    { label: 'About', href: '/about' },
    { label: 'Portfolio', href: '/portfolio' },
    // { label: 'Book Reviews', href: '/reviews' },
    { label: 'Journal', href: '/blog' },
    { label: 'Contact', href: '/contact' },
];

export default function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { isCurrentUrl } = useCurrentUrl();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <div className="md:hidden">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(true)}
                className="hover:bg-neutral-100 text-neutral-900 rounded-full"
                aria-label="Open Navigation Menu"
            >
                <Menu className="size-5" />
            </Button>

            {mounted && createPortal(
                <div className="md:hidden">
                    {/* Backdrop Overlay */}
                    <div 
                        className={cn(
                            'fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300',
                            isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                        )}
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Slide-out Sidebar */}
                    <div
                        className={cn(
                            'fixed top-0 left-0 h-[100dvh] z-[70] w-full max-w-sm bg-white transition-transform duration-300 ease-in-out flex flex-col text-neutral-900 shadow-2xl',
                            isOpen ? 'translate-x-0' : '-translate-x-full'
                        )}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-neutral-100 shrink-0">
                            <div className="flex flex-col">
                                <span className="text-base font-semibold tracking-wider leading-none text-neutral-950 uppercase">
                                    Lelin Artistry
                                </span>
                                <span className="text-[9px] uppercase tracking-[0.28em] font-medium text-neutral-400 mt-1">
                                    Photography
                                </span>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setIsOpen(false)}
                                className="hover:bg-neutral-100 text-neutral-900 rounded-full cursor-pointer"
                                aria-label="Close Navigation Menu"
                            >
                                <X className="size-5" />
                            </Button>
                        </div>

                        {/* Nav Links */}
                        <nav className="flex-1 overflow-y-auto px-8 py-8 flex flex-col space-y-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        'text-2xl font-serif tracking-tight transition-colors',
                                        isCurrentUrl(item.href)
                                            ? 'text-neutral-950 font-semibold'
                                            : 'text-neutral-500 hover:text-neutral-950'
                                    )}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Footer pinned to bottom */}
                        <div className="shrink-0 border-t border-neutral-100 p-6">
                            <p className="text-xs text-neutral-400 tracking-wider uppercase font-medium">
                                &copy; 2026 Lelin Artistry Photography
                            </p>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
