import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';

const INDUSTRIES_LIST = [
    'General Business',
    'iGaming & Video Games',
    'Automotive',
    'Telecommunications',
    'Media & Entertainment',
    'Tourism',
    'Technical',
    'Finance & Banking',
    'Engineering',
    'Software & IT',
    'Education & E-learning',
    'Electronics & Home Appliance',
    'Hotel & Hospitality',
    'Medical & Healthcare',
    'Cosmetics & Beauty',
    'Marketing & Advertising',
    'Literary',
    'Art',
    'Food & Catering',
    'Industrial Manufacturing',
    'Energy & Environment',
    'Shipping',
];

const INDUSTRY_ICON_MAP = [
    [/gaming|video games|igaming/i, 'lucide:gamepad-2'],
    [/automotive/i, 'lucide:car'],
    [/telecommunications/i, 'lucide:radio-tower'],
    [/media|entertainment/i, 'lucide:clapperboard'],
    [/tourism|hotel|hospitality/i, 'lucide:plane'],
    [/technical|engineering/i, 'lucide:wrench'],
    [/finance|banking/i, 'lucide:landmark'],
    [/software|it/i, 'lucide:code-2'],
    [/education|e-learning/i, 'lucide:graduation-cap'],
    [/electronics|home appliance/i, 'lucide:cpu'],
    [/medical|healthcare/i, 'lucide:heart-pulse'],
    [/cosmetics|beauty/i, 'lucide:sparkles'],
    [/marketing|advertising/i, 'lucide:megaphone'],
    [/literary/i, 'lucide:book-open'],
    [/art/i, 'lucide:palette'],
    [/food|catering/i, 'lucide:utensils-crossed'],
    [/industrial manufacturing/i, 'lucide:factory'],
    [/energy|environment/i, 'lucide:leaf'],
    [/shipping/i, 'lucide:ship'],
    [/general/i, 'lucide:briefcase'],
];

const iconForIndustry = (industry) => {
    const found = INDUSTRY_ICON_MAP.find(([matcher]) => matcher.test(industry));

    return found ? found[1] : 'lucide:briefcase';
};

export default function Industries({ brand, pages, industries, contactInfo }) {
    const sourceList = industries && industries.length ? industries : INDUSTRIES_LIST;
    const merged = Array.from(new Set([...sourceList, ...INDUSTRIES_LIST]));

    return (
        <MarketingLayout title="Industries" brand={brand} contactInfo={contactInfo}>
            <main className="pt-32 pb-24 md:pt-44 md:pb-32">
                <div className="max-w-7xl mx-auto px-6">
                    <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border-color)] mb-12 min-h-[360px] md:min-h-[430px]">
                        <img
                            src="/images/industries-hero-handshake.jpg"
                            alt="Data Palace industry partnerships"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/55 to-black/35"></div>

                        <div className="relative z-10 h-full flex items-end p-8 md:p-12 lg:p-14">
                            <div className="max-w-3xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[12px] font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                                    Industries
                                </div>
                                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-5">Empowering Global Communication Across Industries</h1>
                                <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl">
                                    Whether in tech, gaming, or finance, our language solutions adapt to the demands of every industry we serve.
                                </p>
                            </div>
                        </div>
                    </section>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-14">
                        {merged.map((industry) => (
                            <article key={industry} className="service-card border rounded-2xl p-5">
                                <div className="w-10 h-10 rounded-xl bg-[#0066FF]/10 flex items-center justify-center mb-3">
                                    <iconify-icon icon={iconForIndustry(industry)} className="text-lg text-[#0066FF]"></iconify-icon>
                                </div>
                                <h2 className="text-base font-semibold text-[var(--text-primary)]">{industry}</h2>
                            </article>
                        ))}
                    </div>

                    <div className="rounded-3xl border border-[#0066FF]/30 bg-[#0066FF]/10 p-8 md:p-10">
                        <h2 className="text-2xl md:text-4xl font-extrabold text-[var(--text-primary)] mb-4">Need an industry-specific rollout?</h2>
                        <p className="text-[var(--text-secondary)] max-w-3xl mb-7">We adapt linguistic workflows and data operations to each market and compliance requirement.</p>
                        <Link href="/contact" className="inline-flex px-8 py-4 bg-[#0066FF] text-white rounded-full font-bold text-sm uppercase tracking-widest">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </main>
        </MarketingLayout>
    );
}