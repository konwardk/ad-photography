import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Camera } from 'lucide-react';
import PortfolioLayout from '@/layouts/portfolio-layout';

export default function BlogShow({ blog }: { blog: any }) {
    const heroImage =
        blog.images && blog.images.length > 0 ? blog.images[0] : null;
    const galleryImages =
        blog.images && blog.images.length > 1 ? blog.images.slice(1) : [];

    return (
        <PortfolioLayout>
            <Head title={`${blog.blog_title} | Journal`} />

            <article className="mx-auto min-h-screen w-full max-w-4xl px-5 pt-24 pb-32 md:px-8">
                {/* Header */}
                <div className="mt-8 mb-12 md:mt-16">
                    <Link
                        href="/blog"
                        className="group mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-neutral-400 transition-colors hover:text-neutral-950"
                    >
                        <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Journal</span>
                    </Link>

                    <h1 className="font-serif mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-neutral-900">
                        {blog.blog_title}
                    </h1>

                    {/* Metadata line */}
                    <div className="flex items-center gap-4 text-xs text-neutral-500 pb-6 border-b border-neutral-200/80">
                        <span className="flex items-center gap-1.5 font-medium text-neutral-900">
                            <Camera className="size-3.5" /> Abhijit Das
                        </span>
                        <span className="text-neutral-300">•</span>
                        <span className="flex items-center gap-1.5 text-neutral-500">
                            <Calendar className="size-3.5" />
                            {new Date(blog.created_at).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </span>
                    </div>
                </div>

                {/* Hero Image */}
                {heroImage && (
                    <div className="mb-14 overflow-hidden rounded-2xl border border-neutral-200/80 bg-neutral-100 shadow-md">
                        <img
                            src={`/storage/${heroImage}`}
                            alt={blog.blog_title}
                            className="h-auto w-full object-cover transition-transform duration-700 ease-out hover:scale-102"
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                        />
                    </div>
                )}

                {/* Content */}
                <div className="mx-auto max-w-3xl">
                    <div className="text-base sm:text-lg md:text-xl leading-relaxed font-light text-neutral-700 whitespace-pre-wrap">
                        {blog.blog_content}
                    </div>
                </div>

                {/* Gallery */}
                {galleryImages.length > 0 && (
                    <div className="mt-24 border-t border-neutral-200 pt-16">
                        <div className="text-center mb-10">
                            <span className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
                                Field Collection
                            </span>
                            <h3 className="font-serif text-2xl md:text-3xl font-normal text-neutral-900">
                                Photographic Series
                            </h3>
                        </div>

                        <div className="columns-1 gap-6 space-y-6 sm:columns-2">
                            {galleryImages.map((img: string, idx: number) => (
                                <div
                                    key={idx}
                                    className="break-inside-avoid overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 shadow-sm transition-all duration-300 hover:shadow-lg"
                                >
                                    <img
                                        src={`/storage/${img}`}
                                        alt={`Series image ${idx + 1}`}
                                        className="block h-auto w-full transition-transform duration-700 ease-out hover:scale-103"
                                        loading="lazy"
                                        draggable={false}
                                        onContextMenu={(e) => e.preventDefault()}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </PortfolioLayout>
    );
}
