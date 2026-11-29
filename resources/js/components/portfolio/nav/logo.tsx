import { Link } from '@inertiajs/react';
import { Camera } from 'lucide-react';

interface LogoProps {
    href?: string;
    className?: string;
}

export default function Logo({ href = '/', className = '' }: LogoProps) {
    return (
        <Link href={href} className={`flex items-center gap-2.5 group transition-all duration-300 ${className}`}>
            <div className="flex items-center justify-center size-8 bg-neutral-950 text-white rounded-md group-hover:bg-neutral-800 transition-colors shadow-sm">
                <Camera className="size-4" strokeWidth={1.75} />
            </div>
            <div className="flex flex-col text-left">
                <span className="text-sm font-semibold tracking-wider leading-none text-neutral-950 uppercase">
                    Lelin Artistry
                </span>
                <span className="text-[9px] uppercase tracking-[0.28em] font-medium text-neutral-400 mt-1">
                </span>
                <span className="text-[9px] uppercase tracking-[0.28em] font-medium text-neutral-400 mt-1">
                    Photography
                </span>
            </div>
        </Link>
    );
}
