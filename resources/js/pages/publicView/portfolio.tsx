import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import PortfolioLayout from '@/layouts/portfolio-layout';

export default function Portfolio({ categories, photos }: { categories: any[]; photos: any[] }) {
    const [selectedCategory, setSelectedCategory] = useState<number | 'All'>('All');
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    // Filter photos natively based on selection button
    const displayedPhotos = selectedCategory === 'All'
        ? photos
        : photos.filter(p => p.category_id === selectedCategory);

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

    // Handle ESC and Arrow keys for keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selectedIndex === null) return;
            if (e.key === 'Escape') setSelectedIndex(null);

            if (e.key === 'ArrowLeft') {
                setSelectedIndex((prev) => (prev === 0 ? displayedPhotos.length - 1 : prev! - 1));
            }
            if (e.key === 'ArrowRight') {
                setSelectedIndex((prev) => (prev! + 1) % displayedPhotos.length);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, displayedPhotos]);

    const showPrev = () => {
        if (selectedIndex !== null) {
            setSelectedIndex((prev) => (prev === 0 ? displayedPhotos.length - 1 : prev! - 1));
        }
    };

    const showNext = () => {
        if (selectedIndex !== null) {
            setSelectedIndex((prev) => (prev! + 1) % displayedPhotos.length);
        }
    };

    const closeModal = () => setSelectedIndex(null);

    return (
        <PortfolioLayout>
            <Head title="Portfolio | Abhijit Das Photography" />

            {/* Portfolio Grid Section */}
            <section className="pt-24 pb-20 px-5 md:px-12 w-full max-w-[100rem] mx-auto min-h-screen">
                <div className="container mx-auto px-4 lg:px-8">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-3 block">
                            Gallery Collection
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-neutral-900 tracking-tight mb-4">
                            Portfolio
                        </h1>
                        <p className="text-neutral-500 text-sm md:text-base font-light leading-relaxed">
                            A curated selection of visual stories, wildlife moments, and fine art photography.
                        </p>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex justify-center items-center mb-14">
                        <div className="flex items-center gap-2 overflow-x-auto py-2 px-2 max-w-full no-scrollbar">
                            <button
                                onClick={() => setSelectedCategory('All')}
                                className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                                    selectedCategory === 'All'
                                        ? 'bg-neutral-950 text-white shadow-md shadow-neutral-950/15'
                                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200/80 hover:text-neutral-900'
                                }`}
                            >
                                All ({photos.length})
                            </button>
                            {categories.map((cat) => {
                                const count = photos.filter(p => p.category_id === cat.id).length;
                                return (
                                    <button
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(cat.id)}
                                        className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                                            selectedCategory === cat.id
                                                ? 'bg-neutral-950 text-white shadow-md shadow-neutral-950/15'
                                                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200/80 hover:text-neutral-900'
                                        }`}
                                    >
                                        {cat.category_name} {count > 0 && `(${count})`}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Gallery Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {displayedPhotos.length === 0 ? (
                            <div className="col-span-full py-24 text-center rounded-3xl border border-neutral-200/80 bg-neutral-50/50">
                                <p className="text-neutral-500 font-light text-base mb-3">
                                    No photographs found in this collection yet.
                                </p>
                                <button
                                    onClick={() => setSelectedCategory('All')}
                                    className="text-xs uppercase tracking-widest font-semibold text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
                                >
                                    View all works
                                </button>
                            </div>
                        ) : displayedPhotos.map((photo, index) => (
                            <div
                                key={photo.id}
                                onClick={() => setSelectedIndex(index)}
                                className="group relative aspect-[4/5] bg-neutral-100 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <img
                                    src={`/storage/${photo.path}`}
                                    alt={`Portfolio Image ${index + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    loading="lazy"
                                    draggable={false}
                                    onContextMenu={(e) => e.preventDefault()}
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6">
                                    <span className="text-white/70 text-[11px] font-medium tracking-[0.25em] uppercase mb-1">
                                        {photo.category?.category_name || 'Portfolio'}
                                    </span>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white font-serif text-lg tracking-wide">
                                            Moment {index + 1}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-white/90 text-xs uppercase tracking-widest font-semibold border-b border-white/60 pb-0.5">
                                            <Eye className="size-3.5" /> View
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Luxury Photography Lightbox Modal */}
            {mounted && selectedIndex !== null && displayedPhotos[selectedIndex] && createPortal(
                <div 
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in fade-in duration-300"
                    onClick={closeModal}
                >
                    {/* Top control bar */}
                    <div className="absolute top-0 inset-x-0 p-6 flex items-center justify-between text-white/80 z-50">
                        <div className="flex items-center gap-3">
                            <span className="text-xs uppercase tracking-[0.25em] font-medium text-white/60">
                                {displayedPhotos[selectedIndex].category?.category_name || 'Portfolio'}
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-mono tracking-widest text-white/50">
                                {String(selectedIndex + 1).padStart(2, '0')} / {String(displayedPhotos.length).padStart(2, '0')}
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

                    {/* Prev button */}
                    {displayedPhotos.length > 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); showPrev(); }}
                            className="absolute left-4 md:left-8 size-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 flex items-center justify-center cursor-pointer focus:outline-none"
                            aria-label="Previous photograph"
                            title="Previous (Left arrow)"
                        >
                            <ChevronLeft className="size-6" />
                        </button>
                    )}

                    {/* Image display */}
                    <div
                        className="relative w-full h-[100dvh] flex items-center justify-center p-6 md:p-16 cursor-zoom-out"
                        onClick={closeModal}
                    >
                        <img
                            src={`/storage/${displayedPhotos[selectedIndex].path}`}
                            alt={`Gallery Modal Full View`}
                            className="max-w-full max-h-full object-contain select-none shadow-2xl rounded-sm cursor-default"
                            onClick={(e) => e.stopPropagation()}
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                        />
                    </div>

                    {/* Next button */}
                    {displayedPhotos.length > 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); showNext(); }}
                            className="absolute right-4 md:right-8 size-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 flex items-center justify-center cursor-pointer focus:outline-none"
                            aria-label="Next photograph"
                            title="Next (Right arrow)"
                        >
                            <ChevronRight className="size-6" />
                        </button>
                    )}

                    {/* Bottom keyboard hint */}
                    <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-[11px] tracking-[0.2em] uppercase select-none">
                        Esc to close &bull; Arrow keys to navigate
                    </div>
                </div>,
                document.body
            )}
        </PortfolioLayout>
    );
}
