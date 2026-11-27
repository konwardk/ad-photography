import { Head, Link } from '@inertiajs/react';
import { Calendar, ArrowRight } from 'lucide-react';
import PortfolioLayout from '@/layouts/portfolio-layout';

export default function Blogs({ blogs }: { blogs: any }) {
    return (
        <PortfolioLayout>
            <Head title="Journal & Field Notes | Abhijit Das" />

            <div className="mx-auto min-h-screen w-full max-w-[100rem] px-5 pt-24 pb-20 md:px-12">
                {/* Header */}
                <div className="mb-16 flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
                    <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-3 block">
                        Field Notes & Essays
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-neutral-900 mb-4">
                        Journal
                    </h1>
                    <p className="text-neutral-500 text-sm md:text-base font-light leading-relaxed">
                        Behind-the-lens stories, wildlife field observations, and reflections on photography.
                    </p>
                </div>

                {blogs.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-neutral-200/80 bg-neutral-50/50 py-32 text-center max-w-xl mx-auto">
                        <p className="text-base text-neutral-600 font-light mb-2">
                            No journal entries published yet.
                        </p>
                        <span className="text-xs text-neutral-400 uppercase tracking-widest">
                            New field essays coming soon
                        </span>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
                        {blogs.data.map((blog: any) => (
                            <Link
                                href={`/blog/${blog.id}`}
                                key={blog.id}
                                className="group flex flex-col overflow-hidden bg-white border border-neutral-200/80 rounded-2xl transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:border-neutral-300"
                            >
                                {/* Image Wrapper */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                                    {blog.images && blog.images.length > 0 ? (
                                        <img
                                            src={`/storage/${blog.images[0]}`}
                                            alt={blog.blog_title}
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            loading="lazy"
                                            draggable={false}
                                            onContextMenu={(e) => e.preventDefault()}
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-neutral-100">
                                            <span className="text-xs font-medium tracking-widest text-neutral-400 uppercase">
                                                Visual Journal
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                                    <div className="space-y-2.5">
                                        {/* Date */}
                                        <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                                            <Calendar className="size-3.5" />
                                            <span>
                                                {new Date(blog.created_at).toLocaleDateString('en-IN', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h2 className="font-serif text-xl md:text-2xl font-normal leading-snug text-neutral-900 group-hover:text-neutral-600 transition-colors line-clamp-2">
                                            {blog.blog_title}
                                        </h2>

                                        {/* Excerpt */}
                                        <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600 font-light">
                                            {blog.blog_content}
                                        </p>
                                    </div>

                                    {/* Read More */}
                                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-neutral-900 uppercase group-hover:translate-x-0.5 transition-transform">
                                            Read Essay <ArrowRight className="size-3.5" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Minimalist Pagination */}
                {blogs.links && blogs.links.length > 3 && (
                    <div className="mt-16 flex justify-center gap-2">
                        {blogs.links.map((link: any, idx: number) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                                    link.active
                                        ? 'pointer-events-none border-neutral-950 bg-neutral-950 text-white shadow-sm'
                                        : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950'
                                } ${!link.url && 'pointer-events-none cursor-not-allowed opacity-30'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </PortfolioLayout>
    );
}
