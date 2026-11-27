import { Head } from '@inertiajs/react';
import PortfolioLayout from '@/layouts/portfolio-layout';
import { useState, useEffect } from 'react';
import { Mail, MapPin, Clock, Copy, Check, Send, Sparkles } from 'lucide-react';

const IMAGES = [
    {
        src: '/images/bird1.jpg',
        title: 'Avian Solitude',
        location: 'Assam Wildlife Reserve'
    },
    {
        src: '/images/rhino1.jpg',
        title: 'The Great One-Horned',
        location: 'Kaziranga National Park'
    },
    {
        src: '/images/elephant.jpg',
        title: 'Gentle Giants',
        location: 'Eastern Foothills'
    }
];

const INQUIRY_TYPES = [
    'Fine Art Prints',
    'Wildlife Assignment',
    'Commercial Project',
    'Exhibition / Collaboration',
    'General Inquiry'
];

export default function Contact() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [copied, setCopied] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        inquiryType: 'Fine Art Prints',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const emailAddress = 'abhijitdas.photo@gmail.com';

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
        }, 4500);

        return () => clearInterval(interval);
    }, []);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(emailAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Construct mailto link with formatted content
        const subject = encodeURIComponent(`[${formData.inquiryType}] Inquiry from ${formData.name || 'Website Visitor'}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nInquiry Type: ${formData.inquiryType}\n\nMessage:\n${formData.message}`
        );
        
        window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
        setSubmitted(true);
    };

    return (
        <PortfolioLayout>
            <Head title="Contact | Abhijit Das Photography" />

            <section className="min-h-[100dvh] bg-white py-20 md:py-28 pt-28 md:pt-36">
                <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-3 block">
                            Direct Inquiries & Commissions
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-neutral-900 mb-4">
                            Let's Connect
                        </h1>
                        <p className="text-neutral-500 text-sm md:text-base font-light leading-relaxed">
                            Whether you are interested in fine art prints, documentary assignments, or creative collaborations, I'd love to hear from you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        {/* Form & Contact Details Column */}
                        <div className="lg:col-span-7 bg-neutral-50/70 border border-neutral-200/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
                            <h2 className="font-serif text-2xl font-normal text-neutral-900 mb-2">
                                Send a Message
                            </h2>
                            <p className="text-xs text-neutral-500 mb-8 font-light">
                                Fill out the details below to open directly in your mail application, or reach out directly.
                            </p>

                            {submitted ? (
                                <div className="p-8 rounded-xl bg-white border border-neutral-200 text-center space-y-4 animate-in fade-in duration-300">
                                    <div className="size-12 rounded-full bg-neutral-950 text-white flex items-center justify-center mx-auto">
                                        <Check className="size-6" />
                                    </div>
                                    <h3 className="font-serif text-xl text-neutral-900">Thank You For Reaching Out</h3>
                                    <p className="text-sm text-neutral-600 font-light max-w-md mx-auto">
                                        Your email draft was launched. If your mail app did not open, you can send an email directly to <span className="font-medium text-neutral-950">{emailAddress}</span>.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="text-xs uppercase tracking-widest font-semibold text-neutral-700 hover:text-neutral-950 underline underline-offset-4"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Inquiry Category Chips */}
                                    <div>
                                        <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-600 mb-3">
                                            What are you interested in?
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {INQUIRY_TYPES.map((type) => (
                                                <button
                                                    type="button"
                                                    key={type}
                                                    onClick={() => setFormData({ ...formData, inquiryType: type })}
                                                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                                                        formData.inquiryType === type
                                                            ? 'bg-neutral-950 text-white shadow-sm'
                                                            : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400'
                                                    }`}
                                                >
                                                    {type}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Name & Email inputs */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-600 mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="e.g. Jane Doe"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-600 mb-2">
                                                Your Email
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                placeholder="jane@example.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-colors"
                                            />
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-600 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            rows={5}
                                            required
                                            placeholder="Tell me about your project, timeline, location, or the specific print you are inquiring about..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full bg-white border border-neutral-200 rounded-lg p-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-colors resize-none font-light leading-relaxed"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full flex items-center justify-center gap-2 bg-neutral-950 text-white text-xs uppercase tracking-widest font-semibold py-3.5 px-6 rounded-full hover:bg-neutral-800 transition-all duration-300 shadow-sm cursor-pointer"
                                    >
                                        <Send className="size-3.5" />
                                        <span>Compose Message</span>
                                    </button>
                                </form>
                            )}

                            {/* Direct Contact Cards */}
                            <div className="mt-10 pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-white border border-neutral-200/90 flex flex-col justify-between">
                                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-neutral-400 mb-2">
                                        <Mail className="size-3.5" /> Direct Email
                                    </div>
                                    <a
                                        href={`mailto:${emailAddress}`}
                                        className="text-sm font-medium text-neutral-900 hover:underline break-all"
                                    >
                                        {emailAddress}
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleCopyEmail}
                                        className="mt-3 inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 cursor-pointer transition-colors"
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="size-3 text-emerald-600" />
                                                <span className="text-emerald-600 font-medium">Copied to clipboard</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="size-3" />
                                                <span>Copy email address</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="p-4 rounded-xl bg-white border border-neutral-200/90 space-y-2">
                                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-neutral-400">
                                        <MapPin className="size-3.5" /> Studio Location
                                    </div>
                                    <p className="text-sm font-medium text-neutral-900">
                                        Assam, Northeast India
                                    </p>
                                    <p className="text-xs text-neutral-500 flex items-center gap-1 pt-1">
                                        <Clock className="size-3" /> Available for travel & field work
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Visual Image Card */}
                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-6 shadow-sm sticky top-28 space-y-4">
                                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-950">
                                    {IMAGES.map((img, index) => (
                                        <div
                                            key={img.src}
                                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                                index === currentImageIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                            }`}
                                        >
                                            <img
                                                src={img.src}
                                                alt={img.title}
                                                className="h-full w-full object-cover"
                                                draggable={false}
                                                onContextMenu={(e) => e.preventDefault()}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                                            <div className="absolute bottom-5 inset-x-5 text-white">
                                                <span className="text-[10px] uppercase tracking-[0.25em] text-white/70 block mb-0.5">
                                                    {img.location}
                                                </span>
                                                <span className="font-serif text-lg tracking-wide">
                                                    {img.title}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-3 text-center">
                                    <p className="text-xs font-serif text-neutral-600 italic">
                                        &ldquo;Every frame carries a narrative of stillness, patience, and untamed beauty.&rdquo;
                                    </p>
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 mt-2 block font-medium">
                                        Abhijit Das Photography
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PortfolioLayout>
    );
}
