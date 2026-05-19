import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';
import { clip } from '@/lib/content';

const SOLUTION_ICONS = [
    'lucide:brain',
    'lucide:gamepad2',
    'lucide:cloud',
    'lucide:smartphone',
    'lucide:shopping-cart',
    'lucide:code',
    'lucide:building-2',
    'lucide:hospital',
    'lucide:banknote',
];

export default function Solutions({ brand, pages, servicePages, industries, contactInfo }) {
    const cards = industries?.slice(0, 9).map((industry, index) => ({
        industry,
        icon: SOLUTION_ICONS[index % SOLUTION_ICONS.length],
        service: servicePages?.[index % (servicePages?.length || 1)],
    }));

    return (
        <MarketingLayout title="Solutions" brand={brand} contactInfo={contactInfo}>
            <main className="pt-32 pb-24 md:pt-48 md:pb-32 px-6 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 md:mb-24 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-[#0066FF] text-[12px] font-bold tracking-widest uppercase mb-6">
                            <iconify-icon icon="lucide:globe" className="text-sm"></iconify-icon>
                            Global Markets
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-[var(--text-primary)] mb-6">Industry Solutions</h1>
                        <p className="text-lg md:text-xl text-[var(--text-secondary)] font-normal leading-relaxed max-w-2xl">
                            {pages?.industries?.excerpt || 'Specialized multilingual operations and data infrastructure tailored for the world\'s most demanding technology sectors.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {cards?.map((item) => (
                            <article key={item.industry} className="service-card p-8 flex flex-col items-start border rounded-xl group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,102,255,0.15)]">
                                <iconify-icon icon={item.icon} className="text-4xl text-[#0066FF] mb-6 group-hover:scale-110 transition-transform duration-300"></iconify-icon>
                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">{item.industry}</h3>
                                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-8">{clip(item.service?.excerpt || pages?.services?.excerpt, 170)}</p>
                                <Link href={item.service ? `/services/${item.service.slug}` : '/services'} className="mt-auto flex items-center gap-2 text-[#0066FF] text-sm font-bold uppercase tracking-widest group/btn">
                                    Learn More
                                    <iconify-icon icon="lucide:chevron-right" className="group-hover/btn:translate-x-1 transition-transform"></iconify-icon>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </main>
        </MarketingLayout>
    );
}
