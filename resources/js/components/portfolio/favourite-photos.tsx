import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, ArrowRight, Eye } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function FavouritePhotos({ photos }: { photos: any[] }) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Prevent background scrolling when modal is open
    useEffect(() => {
        if (selectedIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [selectedIndex]);

    const showPrev = () => {
        if (selectedIndex !== null) {
            setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev! - 1));
        }
    };

    const showNext = () => {
        if (selectedIndex !== null) {
            setSelectedIndex((prev) => (prev! + 1) % photos.length);
        }
    };

    const closeModal = () => setSelectedIndex(null);

    if (!photos || photos.length === 0) return null;

    return (
        <section className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-3">
                        Curated Highlights
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-neutral-900 tracking-tight">
                        Selected Works
                    </h2>
                    <div className="h-0.5 w-10 bg-neutral-300 mt-5"></div>
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {photos.map((photo, index) => (
                        <div
                            key={photo.id}
                            onClick={() => setSelectedIndex(index)}
                            className="group relative aspect-[4/5] bg-neutral-100 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            <img
                                src={`/storage/${photo.path}`}
                                alt={`Favourite photo ${index + 1}`}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                loading="lazy"
                                draggable={false}
                                onContextMenu={(e) => e.preventDefault()}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6">
                                <span className="text-white/70 text-[11px] font-medium tracking-[0.25em] uppercase mb-1">
                                    {photo.category?.category_name || 'Featured Piece'}
                                </span>
                                <div className="flex items-center justify-between">
                                    <span className="text-white font-serif text-lg tracking-wide">
                                        Frame {index + 1}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-white/90 text-xs uppercase tracking-widest font-semibold border-b border-white/60 pb-0.5">
                                        <Eye className="size-3.5" /> View
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 flex justify-center">
                    <Link
                        href="/portfolio"
                        className="group flex items-center gap-2.5 text-neutral-900 font-semibold uppercase tracking-widest text-xs border border-neutral-300 px-8 py-4 rounded-full hover:bg-neutral-950 hover:text-white hover:border-neutral-950 transition-all duration-300 shadow-sm"
                    >
                        Explore Complete Portfolio
                        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>

            {/* Lightbox Modal */}
            {mounted && selectedIndex !== null && photos[selectedIndex] && createPortal(
                <div 
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in fade-in duration-300" 
                    onClick={closeModal}
                >
                    {/* Top control bar */}
                    <div className="absolute top-0 inset-x-0 p-6 flex items-center justify-between text-white/80 z-50">
                        <span className="text-xs uppercase tracking-[0.25em] font-medium text-white/60">
                            {photos[selectedIndex].category?.category_name || 'Featured Work'}
                        </span>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-mono tracking-widest text-white/50">
                                {String(selectedIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                            </span>
                            <button
                                onClick={closeModal}
                                className="size-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                                aria-label="Close Lightbox"
                                title="Close (Esc)"
                            >
                                <X className="size-5" />
                            </button>
                        </div>
                    </div>

                    {photos.length > 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); showPrev(); }}
                            className="absolute left-4 md:left-8 size-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 flex items-center justify-center cursor-pointer focus:outline-none"
                            aria-label="Previous photo"
                            title="Previous (Left arrow)"
                        >
                            <ChevronLeft className="size-6" />
                        </button>
                    )}

                    <div className="relative w-full h-[100dvh] flex items-center justify-center p-6 md:p-16 cursor-zoom-out">
                        <img
                            src={`/storage/${photos[selectedIndex].path}`}
                            alt={`Gallery Modal Full View`}
                            className="max-w-full max-h-full object-contain select-none shadow-2xl rounded-sm cursor-default"
                            onClick={(e) => e.stopPropagation()}
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                        />
                    </div>

                    {photos.length > 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); showNext(); }}
                            className="absolute right-4 md:right-8 size-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 flex items-center justify-center cursor-pointer focus:outline-none"
                            aria-label="Next photo"
                            title="Next (Right arrow)"
                        >
                            <ChevronRight className="size-6" />
                        </button>
                    )}

                    <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-[11px] tracking-[0.2em] uppercase select-none">
                        Esc to close &bull; Arrow keys to navigate
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}
