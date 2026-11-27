import { Head } from '@inertiajs/react';
import PortfolioLayout from '@/layouts/portfolio-layout';
import { Hero } from '@/components/portfolio/hero';
import FavouritePhotos from '@/components/portfolio/favourite-photos';

export default function Welcome({ carouselPhotos, favouritePhotos }: { carouselPhotos: any[], favouritePhotos: any[] }) {
    return (
        <PortfolioLayout>
            <Head title="Abhijit Das | Fine Art & Wildlife Photography" />

            <Hero photos={carouselPhotos} />

            {/* Intro Quote Section */}
            <section className="py-24 md:py-32 bg-neutral-50/60 text-center flex flex-col items-center justify-center border-b border-neutral-200/70">
                <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                    <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-6 block">
                        Visual Perspective
                    </span>
                    <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl font-normal leading-relaxed text-neutral-800 italic mb-8">
                        &ldquo;While the eye believes it has seen everything before it, the photograph quietly reveals how much was left unnoticed — the fleeting expressions, the silent emotions, the unnoticed details that only time and stillness allow us to truly understand.&rdquo;
                    </blockquote>
                    <div className="w-12 h-px bg-neutral-300 mx-auto mb-6"></div>
                    <h2 className="text-xs md:text-sm uppercase tracking-[0.25em] font-semibold text-neutral-900">
                        Few Captured Moments, Timeless Stories
                    </h2>
                </div>
            </section>

            {/* Favourite Photos Section */}
            <FavouritePhotos photos={favouritePhotos} />
        </PortfolioLayout>
    );
}
