import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const IMAGES = [
    {
        src: "/images/3face.jpg",
        thumb: "/images/3face.jpg",
        alt: "Featured Work 1"
    },
    {
        src: "/images/elephant.jpg",
        thumb: "/images/elephant.jpg",
        alt: "Featured Work 2"
    },
    {
        src: "/images/flower.jpg",
        thumb: "/images/flower.jpg",
        alt: "Featured Work 3"
    },
    {
        src: "/images/rhino1.jpg",
        thumb: "/images/rhino1.jpg",
        alt: "Featured Work 4"
    },
    {
        src: "/images/bird1.jpg",
        thumb: "/images/bird1.jpg",
        alt: "Featured Work 5"
    }
];

export default function Hero({ photos = [] }: { photos?: any[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Map database photos to the carousel format if available
    const carouselItems = photos.length > 0 
        ? photos.map(p => ({
            src: `/storage/${p.path}`,
            thumb: `/storage/${p.path}`,
            alt: `Portfolio Work ${p.id}`
        })) 
        : IMAGES;

    useEffect(() => {
        if (isPaused || carouselItems.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length);
        }, 3500);

        return () => clearInterval(timer);
    }, [isPaused, carouselItems.length]);

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));
    };

    return (
        <section 
            className="relative h-[100dvh] -mt-10 w-full flex flex-col justify-end overflow-hidden bg-neutral-950 text-white"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Background Image Carousel */}
            <div className="absolute inset-0 z-0 w-full h-full">
                {carouselItems.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                    >
                        <img
                            src={image.src}
                            alt={image.alt}
                            className={`w-full h-full object-cover transition-transform duration-7000 ease-out ${
                                index === currentIndex ? 'scale-105' : 'scale-100'
                            }`}
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                        />
                        {/* Cinematic subtle vignette overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />
                    </div>
                ))}
            </div>

            {/* Mobile slide indicator */}
            <div className="md:hidden relative z-20 px-6 mb-4 flex items-center justify-between text-white/90">
                <span className="font-mono text-xs tracking-widest text-white/70">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(carouselItems.length).padStart(2, '0')}
                </span>
                <div className="flex gap-1.5">
                    {carouselItems.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={`h-1 rounded-full transition-all duration-300 ${
                                i === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/40'
                            }`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* Controls & Thumbnail Strip */}
            <div className="relative z-20 w-full flex items-center justify-between bg-black/60 backdrop-blur-md border-t border-white/10 text-white py-0">
                {carouselItems.length > 1 && (
                    <button
                        onClick={prevImage}
                        className="flex items-center justify-center gap-2 text-white/80 hover:text-white transition-colors uppercase text-xs font-semibold tracking-widest px-4 md:px-8 py-5 md:py-6 border-r border-white/10 cursor-pointer hover:bg-white/10"
                        aria-label="Previous Photo"
                    >
                        <ChevronLeft className="size-4" />
                        <span className="hidden sm:inline">Prev</span>
                    </button>
                )}

                {/* Thumbnails on Desktop */}
                <div className="hidden md:flex items-center h-full flex-1 overflow-hidden">
                    <div className="flex w-full h-20">
                        {carouselItems.map((image, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-full flex-1 transition-all duration-500 border-r border-white/10 relative cursor-pointer overflow-hidden group ${
                                    index === currentIndex
                                        ? 'flex-[1.4] opacity-100 ring-2 ring-inset ring-white'
                                        : 'opacity-50 hover:opacity-90'
                                }`}
                                aria-label={`View photo ${index + 1}`}
                            >
                                <img
                                    src={image.thumb}
                                    alt={`Thumb ${index + 1}`}
                                    className={`w-full h-full object-cover transition-all duration-700 ${
                                        index === currentIndex ? 'scale-105' : 'grayscale group-hover:grayscale-0 group-hover:scale-105'
                                    }`}
                                    draggable={false}
                                    onContextMenu={(e) => e.preventDefault()}
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                            </button>
                        ))}
                    </div>
                </div>

                {carouselItems.length > 1 && (
                    <button
                        onClick={nextImage}
                        className="flex items-center justify-center gap-2 text-white/80 hover:text-white transition-colors uppercase text-xs font-semibold tracking-widest px-4 md:px-8 py-5 md:py-6 border-l border-white/10 cursor-pointer hover:bg-white/10"
                        aria-label="Next Photo"
                    >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="size-4" />
                    </button>
                )}
            </div>
        </section>
    );
}
