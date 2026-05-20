import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';
import { serviceIconFor } from '@/lib/content';

const SERVICE_CATALOG = [
    {
        slug: 'multilingual-translation-services',
        title: 'Multilingual Translation Services',
        description: 'Native translation in 30+ languages.',
    },
    {
        slug: 'localization',
        title: 'Localization',
        description: 'Cultural adaptation for products and content.',
    },
    {
        slug: 'machine-translation-post-editing-mtpe',
        title: 'Machine Translation Post-Editing',
        description: 'Human-edited MT for clarity and tone.',
    },
    {
        slug: 'proofreading-and-editing',
        title: 'Proofreading & Editing',
        description: 'Polished grammar, style, and fluency.',
    },
    {
        slug: 'transcription',
        title: 'Transcription',
        description: 'Accurate audio and video transcription.',
    },
    {
        slug: 'interpretation',
        title: 'Interpretation',
        description: 'Live interpretation for meetings and events.',
    },
    {
        slug: 'multilingual-customer-support-service',
        title: 'Multilingual Customer Support',
        description: '24/7 multilingual human support.',
    },
    {
        slug: 'data-annotation',
        title: 'Data Annotation',
        description: 'Reliable labeling for AI and ML.',
    },
    {
        slug: 'subtitling-and-voiceover',
        title: 'Subtitling & Voiceover',
        description: 'Native subtitles and voiceovers.',
    },
    {
        slug: 'content-writing',
        title: 'Content Writing',
        description: 'SEO content aligned to your brand.',
    },
    {
        slug: 'data-entry-management',
        title: 'Data Entry & Management',
        description: 'Secure data entry and CRM updates.',
    },
    {
        slug: 'qa-testing',
        title: 'QA & Testing',
        description: 'Language and UX QA for global releases.',
    },
];

const resolveServiceHref = (slug, servicePages = []) => {
    const found = servicePages.find((item) => item.slug === slug);

    return found ? `/services/${found.slug}` : '/services';
};

export default function Services({ brand, pages, servicePages, contactInfo }) {
    return (
        <MarketingLayout title="Services" brand={brand} contactInfo={contactInfo}>
            <main className="pt-32 pb-24 md:pt-44 md:pb-32">
                <div className="max-w-7xl mx-auto px-6">
                    <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border-color)] mb-14 min-h-[380px] md:min-h-[460px]">
                        <img
                            src="/images/services-hero-network.jpg"
                            alt="Global service network"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/40"></div>

                        <div className="relative z-10 h-full flex items-end p-8 md:p-12 lg:p-14">
                            <div className="max-w-3xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[12px] font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                                    Our Services
                                </div>
                                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-5">Our Services</h1>
                                <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl">
                                    From translation to data annotation, we deliver people-powered solutions that scale with your vision.
                                </p>
                            </div>
                        </div>
                    </section>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {SERVICE_CATALOG.map((service) => (
                            <article key={service.slug} className="service-card p-4 border rounded-xl flex flex-col">
                                <div className="w-8 h-8 rounded-lg bg-[#0066FF]/10 flex items-center justify-center mb-3">
                                    <iconify-icon icon={serviceIconFor(service.slug)} className="text-lg text-[#0066FF]"></iconify-icon>
                                </div>
                                <h3 className="text-[0.95rem] font-semibold mb-1.5 text-[var(--text-primary)] leading-snug">{service.title}</h3>
                                <p className="text-xs text-[var(--text-secondary)] leading-snug mb-3">{service.description}</p>
                                <Link href={resolveServiceHref(service.slug, servicePages || [])} className="mt-auto inline-flex items-center gap-1.5 text-[#0066FF] text-sm font-semibold hover:gap-2 transition-all">
                                    View More
                                    <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                                </Link>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14 rounded-3xl border border-[#0066FF]/30 bg-[#0066FF]/10 p-7 md:p-9">
                        <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-3">Ready to scale smarter?</h3>
                        <p className="text-[var(--text-secondary)] mb-6">Partner with Data Palace and power your global growth today.</p>
                        <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-[#0066FF] text-white rounded-full font-bold hover:bg-[#0052cc] transition-all">
                            Contact Us
                            <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                        </Link>
                    </div>
                </div>
            </main>
        </MarketingLayout>
    );
}