import { Head, Link } from '@inertiajs/react';
import PortfolioLayout from '@/layouts/portfolio-layout';
import { Download, ExternalLink, Newspaper, Calendar, ArrowLeft } from 'lucide-react';

export default function BookShow({ book }: { book: any }) {
    return (
        <PortfolioLayout>
            <Head title={`${book.book_name} | Reviews`} />

            <article className="pt-20 pb-32 px-5 md:px-12 w-full max-w-6xl mx-auto min-h-screen">
                <div className="mb-10 mt-8 md:mt-12">
                    <Link
                        href="/reviews"
                        className="group inline-flex items-center gap-2 text-neutral-400 hover:text-neutral-950 transition-colors text-xs uppercase tracking-widest font-semibold"
                    >
                        <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Book Reviews</span>
                    </Link>
                </div>

                <div className="flex flex-col md:flex-row items-start gap-12 lg:gap-16 mb-24">
                    {/* Cover Column */}
                    <div className="w-full md:w-2/5 lg:w-1/3 shrink-0">
                        {book.cover_image ? (
                            <div className="rounded-2xl overflow-hidden shadow-xl sticky top-32 group border border-neutral-200/80 bg-neutral-50 p-4">
                                <img
                                    src={`/storage/${book.cover_image}`}
                                    alt={book.book_name}
                                    className="w-full h-auto object-contain block transition-transform duration-700 ease-out group-hover:scale-103 rounded-lg"
                                    draggable={false}
                                    onContextMenu={(e) => e.preventDefault()}
                                />
                            </div>
                        ) : (
                            <div className="w-full aspect-[3/4] bg-neutral-100 rounded-2xl flex items-center justify-center border border-neutral-200 sticky top-32">
                                <span className="text-neutral-400 font-medium tracking-widest uppercase text-xs">
                                    No Cover Provided
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Meta Column */}
                    <div className="w-full md:w-3/5 lg:w-2/3 flex flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="text-xs uppercase tracking-widest text-neutral-800 font-semibold bg-neutral-100 px-3.5 py-1 rounded-full border border-neutral-200">
                                {book.publisher_name}
                            </span>
                            <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                                {book.published_date}
                            </span>
                        </div>

                        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-neutral-900 mb-6 leading-tight">
                            {book.book_name}
                        </h1>

                        <div className="text-base md:text-lg text-neutral-700 font-light leading-relaxed whitespace-pre-wrap">
                            {book.description || (
                                <span className="italic text-neutral-400">
                                    No comprehensive description provided for this specific monograph.
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="border-t border-neutral-200 pt-16 mt-12">
                    <div className="mb-10 flex items-center gap-3">
                        <Newspaper className="size-6 text-neutral-500" />
                        <h3 className="font-serif text-2xl md:text-3xl font-normal text-neutral-900 tracking-tight">
                            Press & Critical Reviews
                        </h3>
                        <span className="bg-neutral-100 text-neutral-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-neutral-200">
                            {book.reviews?.length || 0}
                        </span>
                    </div>

                    {!book.reviews || book.reviews.length === 0 ? (
                        <div className="bg-neutral-50 border border-neutral-200/80 rounded-2xl p-12 text-center text-neutral-500 text-sm font-light">
                            No external press articles or reviews have been attached to this book yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {book.reviews.map((review: any) => (
                                <div
                                    key={review.id}
                                    className="bg-white border border-neutral-200/80 hover:border-neutral-300 hover:shadow-lg transition-all duration-300 rounded-2xl p-6 flex flex-col justify-between h-full group"
                                >
                                    <div>
                                        <div className="flex justify-between items-start gap-4 mb-4">
                                            <span className="text-xs uppercase tracking-wider text-neutral-700 font-semibold">
                                                {review.magazine_name}
                                            </span>
                                            <span className="text-xs text-neutral-400 flex items-center gap-1">
                                                <Calendar className="size-3" /> {review.date}
                                            </span>
                                        </div>
                                        <h4 className="font-serif text-lg font-normal text-neutral-900 group-hover:text-neutral-600 transition-colors mb-6 leading-snug">
                                            {review.title}
                                        </h4>
                                    </div>

                                    <div className="pt-4 border-t border-neutral-100 mt-auto">
                                        {review.path ? (
                                            <>
                                                {review.path.endsWith('.pdf') ? (
                                                    <a
                                                        href={`/storage/${review.path}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="flex items-center justify-center w-full gap-2 text-xs font-semibold text-white uppercase tracking-wider bg-neutral-950 hover:bg-neutral-800 transition-colors px-4 py-2.5 rounded-full shadow-sm"
                                                    >
                                                        <Download className="size-3.5" /> Download PDF Review
                                                    </a>
                                                ) : (
                                                    <a
                                                        href={`/storage/${review.path}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="flex items-center justify-center w-full gap-2 text-xs font-semibold text-neutral-800 uppercase tracking-wider bg-neutral-100 hover:bg-neutral-200 transition-colors px-4 py-2.5 rounded-full border border-neutral-200"
                                                    >
                                                        <ExternalLink className="size-3.5" /> View Cutout
                                                    </a>
                                                )}
                                            </>
                                        ) : (
                                            <div className="bg-neutral-50 text-neutral-400 text-xs font-medium uppercase tracking-wider py-2.5 rounded-full text-center border border-neutral-100">
                                                No Attachment
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </article>
        </PortfolioLayout>
    );
}
