import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Camera, Compass, Award, Heart } from 'lucide-react';
import PortfolioLayout from '@/layouts/portfolio-layout';

export default function About() {
    return (
        <PortfolioLayout>
            <Head title="About | Abhijit Das Photography" />

            <section className="py-20 md:py-28 pt-28 md:pt-36 bg-white min-h-[100dvh]">
                <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
                    {/* Header */}
                    <div className="max-w-3xl mb-16">
                        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-3 block">
                            Behind The Shutter
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-neutral-900 mb-6">
                            About The Photographer
                        </h1>
                        <p className="text-neutral-500 text-lg font-light leading-relaxed">
                            Observing the quiet beauty of the natural world, capturing fleeting gestures, and freezing raw moments into timeless visual poetry.
                        </p>
                    </div>

                    {/* Main Story & Profile Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Left narrative */}
                        <div className="lg:col-span-7 space-y-8 text-neutral-700 text-base md:text-lg leading-relaxed font-light">
    <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-normal first-letter:mr-3 first-letter:float-left first-letter:text-neutral-950">
        Photography is the quiet discipline of paying attention. It is less about what stands before the lens and more about the perspective brought to it. My work is driven by a desire to uncover the overlooked—finding stillness, weight, and resonance in moments that would otherwise vanish unnoticed.
    </p>

    <blockquote className="font-serif text-2xl md:text-3xl text-neutral-900 italic border-l-2 border-neutral-950 pl-6 py-2 my-8 leading-snug">
        “A photograph is a quiet conversation—an invitation to slow down and feel the unspoken story inside a single frame.”
    </blockquote>

    <p>
        Every frame is an effort to preserve the raw atmosphere of a passing instant. Whether tracing the vast contours of untouched landscapes or capturing the unguarded poise of wildlife, I gravitate toward the interplay of shifting natural light, deep shadow, and organic texture.
    </p>

    <p>
        Away from the camera, you will find me mapping out remote trails, studying the mechanics of visual storytelling, and refining my craft. I value stillness over urgency—knowing that the most honest images are earned by waiting patiently for the light and the environment to align.
    </p>

    {/* Philosophy Pillars */}
    <div className="pt-6 border-t border-neutral-200">
        <h2 className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400 mb-6">
            Creative Principles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80">
                <Camera className="size-5 text-neutral-900 mb-3" />
                <h3 className="font-semibold text-sm text-neutral-900 mb-1">Unscripted Truth</h3>
                <p className="text-xs text-neutral-500 font-normal leading-relaxed">
                    Respecting raw light and wild subjects as they are, without manipulation or staging.
                </p>
            </div>
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80">
                <Compass className="size-5 text-neutral-900 mb-3" />
                <h3 className="font-semibold text-sm text-neutral-900 mb-1">Deliberate Stillness</h3>
                <p className="text-xs text-neutral-500 font-normal leading-relaxed">
                    Embracing slow observation until nature reveals its most fleeting, honest moments.
                </p>
            </div>
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80">
                <Heart className="size-5 text-neutral-900 mb-3" />
                <h3 className="font-semibold text-sm text-neutral-900 mb-1">Emotional Resonance</h3>
                <p className="text-xs text-neutral-500 font-normal leading-relaxed">
                    Composing frames that evoke quiet wonder and a lasting bond with the natural world.
                </p>
            </div>
        </div>
    </div>
</div>

                        {/* Right Showcase Card */}
                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 lg:p-8 space-y-6 shadow-sm sticky top-28">
                                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-200 shadow-md">
                                    <img
                                        src="/images/img1.jpg"
                                        alt="Passion"
                                        className="w-full h-full object-cover"
                                        draggable={false}
                                        onContextMenu={(e) => e.preventDefault()}
                                    />
                                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 text-white">
                                        <span className="text-[10px] uppercase tracking-[0.25em] text-white/70 block">
                                            
                                        </span>
                                        <span className="font-serif text-lg">
                                            
                                        </span>
                                    </div>
                                </div>

                                {/* Photographer Quick Facts */}
                                <div className="space-y-3 pt-2 text-sm">
                                    <div className="flex justify-between py-2 border-b border-neutral-200">
                                        <span className="text-neutral-500 text-xs uppercase tracking-wider">Discipline</span>
                                        <span className="font-medium text-neutral-900 text-xs">Wildlife & Fine Art</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-neutral-200">
                                        <span className="text-neutral-500 text-xs uppercase tracking-wider">Location</span>
                                        <span className="font-medium text-neutral-900 text-xs">Assam, India</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-neutral-200">
                                        <span className="text-neutral-500 text-xs uppercase tracking-wider">Availability</span>
                                        <span className="font-medium text-emerald-600 text-xs flex items-center gap-1.5">
                                            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                            Available for Assignments
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                    <Link
                                        href="/portfolio"
                                        className="flex-1 text-center text-xs uppercase tracking-widest font-semibold py-3 px-4 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 transition-colors shadow-sm"
                                    >
                                        View Portfolio
                                    </Link>
                                    <Link
                                        href="/contact"
                                        className="flex-1 text-center text-xs uppercase tracking-widest font-semibold py-3 px-4 rounded-full border border-neutral-300 text-neutral-800 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                                    >
                                        Get In Touch
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PortfolioLayout>
    );
}
