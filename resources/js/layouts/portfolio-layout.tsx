import { NavBar } from '@/components/portfolio/nav';
import Footer from '@/components/portfolio/footer';

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white font-sans antialiased flex flex-col">
            <NavBar />
            <main className="flex-1 min-h-screen flex flex-col pt-10 pb-16">
                {children}
            </main>
            <Footer />
        </div>
    );
}
