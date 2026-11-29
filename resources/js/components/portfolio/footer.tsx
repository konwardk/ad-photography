import { Instagram, Facebook, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-neutral-200/80 bg-neutral-50/60 py-12 text-neutral-600">
            <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
                <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
                    {/* Brand */}
                    <div className="group flex flex-col items-center md:items-start cursor-default">
                        <span className="text-lg leading-none font-semibold tracking-wider text-neutral-900 uppercase">
                            Lelin Artistry
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.28em] font-medium text-neutral-400 mt-1">
                        </span>
                        <span className="mt-1.5 text-[9px] font-medium tracking-[0.3em] text-neutral-400 uppercase">
                            Photography
                        </span>
                    </div>

                    {/* Copyright & Credits */}
                    <div className="flex flex-col items-center md:items-center gap-1 text-xs text-neutral-500">
                        <p>
                            &copy; {new Date().getFullYear()} Lelin Artistry Photography. All rights reserved.
                        </p>
                        <p className="text-[11px] text-neutral-400">
                            Crafted by{' '}
                            <a
                                href="http://dkonware.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-neutral-700 hover:text-neutral-950 transition-colors underline-offset-4 hover:underline"
                            >
                                Dkonware
                            </a>
                        </p>
                    </div>

                    {/* Socials & Back to Top */}
                    <div className="flex items-center gap-5">
                        <div className="flex items-center gap-3 text-neutral-500">
                            <a
                                href="https://www.instagram.com/lelin.nova?lqvp=cmJzdnZ6d3RmOW9p"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="size-9 rounded-full border border-neutral-200 flex items-center justify-center transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                                aria-label="Instagram"
                            >
                                <Instagram className="size-4" />
                            </a>
                            <a
                                href="https://www.facebook.com/share/1DogtXUJzJ/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="size-9 rounded-full border border-neutral-200 flex items-center justify-center transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                                aria-label="Facebook"
                            >
                                <Facebook className="size-4" />
                            </a>
                            {/* <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="size-9 rounded-full border border-neutral-200 flex items-center justify-center transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="size-4" />
                            </a> */}
                        </div>

                        <button
                            onClick={scrollToTop}
                            className="size-9 rounded-full border border-neutral-200 text-neutral-500 flex items-center justify-center transition-all duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white cursor-pointer ml-2"
                            aria-label="Back to top"
                            title="Back to top"
                        >
                            <ArrowUp className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
