import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Logo from './logo';
import NavLink from './nav-link';
import MobileNav from './mobile-nav';

export default function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                'fixed z-50 transition-all duration-500 ease-in-out',
                isScrolled
                    ? 'top-0 inset-x-0 w-full bg-white/90 backdrop-blur-md border-b border-neutral-200/80 shadow-sm py-3 px-6 md:px-12'
                    : 'top-5 inset-x-0 mx-auto w-[92%] max-w-4xl bg-white/85 backdrop-blur-md shadow-lg shadow-black/[0.03] rounded-full border border-neutral-200/80 py-2.5 px-6 md:px-8'
            )}
        >
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                    <div className="md:hidden flex items-center">
                        <MobileNav />
                    </div>
                    <Logo />
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    <NavLink href="/about">About</NavLink>
                    <NavLink href="/portfolio">Portfolio</NavLink>
                    {/* <NavLink href="/reviews">Book Reviews</NavLink> */}
                    <NavLink href="/blog">Journal</NavLink>
                    <NavLink href="/contact">Contact</NavLink>
                </nav>
            </div>
        </header>
    );
}
