import { Head, Link } from '@inertiajs/react';
import { BookOpen } from 'lucide-react';
import PortfolioLayout from '@/layouts/portfolio-layout';

export default function Books({ books }: { books: any }) {
    return (
        <PortfolioLayout>
            <Head title="Book Reviews & Literature | Abhijit Das" />

            <div className="mx-auto min-h-screen w-full max-w-[100rem] px-5 pt-24 pb-20 md:px-12">
                {/* Header */}
                <div className="mb-16 flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
                    <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-3 block">
                        Reading & Monograph Studies
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-neutral-900 mb-4">
                        Book Reviews
                    </h1>
                    <p className="text-neutral-500 text-sm md:text-base font-light leading-relaxed">
                        Curated critiques, monograph studies, and recommendations exploring the history and mastery of photography.
                    </p>
                </div>

                {books.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-neutral-200/80 bg-neutral-50/50 py-32 text-center max-w-xl mx-auto">
                        <BookOpen className="size-8 text-neutral-400 mb-3" />
                        <p className="text-base text-neutral-600 font-light mb-1">
                            No book reviews published yet.
                        </p>
                        <span className="text-xs text-neutral-400 uppercase tracking-widest">
                            Check back soon for new monographs
                        </span>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto">
                        {books.data.map((book: any) => (
                            <Link
                                href={`/reviews/${book.id}`}
                                key={book.id}
                                className="group flex flex-col bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-neutral-300 transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
                            >
                                <div className="w-full aspect-[4/3] overflow-hidden relative flex items-center justify-center bg-neutral-50 p-6 border-b border-neutral-100">
                                    {book.cover_image ? (
                                        <img
                                            src={`/storage/${book.cover_image}`}
                                            alt={book.book_name}
                                            className="w-full h-full object-contain transition-all duration-700 ease-out group-hover:scale-105"
                                            loading="lazy"
                                            draggable={false}
                                            onContextMenu={(e) => e.preventDefault()}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <span className="text-neutral-400 font-medium tracking-widest uppercase text-xs">
                                                No Cover Available
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-neutral-100 text-xs">
                                            <span className="uppercase tracking-wider text-neutral-800 font-semibold">
                                                {book.publisher_name}
                                            </span>
                                            <span className="text-neutral-300">•</span>
                                            <span className="uppercase tracking-wider text-neutral-400">
                                                {book.published_date}
                                            </span>
                                        </div>
                                        <h2 className="font-serif text-xl md:text-2xl font-normal text-neutral-900 group-hover:text-neutral-600 transition-colors mb-2">
                                            {book.book_name}
                                        </h2>
                                        <p className="text-neutral-600 font-light text-sm leading-relaxed line-clamp-3">
                                            {book.description || "An intuitive and deep dive studying photography techniques and uncovering spectacular imagery mirroring the history of lens craft."}
                                        </p>
                                    </div>
                                    <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900 group-hover:underline underline-offset-4 pt-2">
                                        Read Review &rarr;
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {books.links && books.links.length > 3 && (
                    <div className="mt-16 flex justify-center gap-2">
                        {books.links.map((link: any, idx: number) => (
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
