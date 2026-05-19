import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';
import { serviceIconFor } from '@/lib/content';

const SERVICE_CATALOG = [
    {
        slug: 'multilingual-translation-services',
        title: 'Multilingual Translation Services',
        description: 'High-quality translations in 50+ languages by native linguists and industry specialists.',
    },
    {
        slug: 'localization',
        title: 'Localization',
        description: 'Full cultural adaptation of your content, products, and user experience.',
    },
    {
        slug: 'machine-translation-post-editing-mtpe',
        title: 'Machine Translation Post-Editing',
        description: 'Human-enhanced machine translations for tone, clarity, and accuracy.',
    },
    {
        slug: 'proofreading-and-editing',
        title: 'Proofreading & Editing',
        description: 'Professional polishing of content to ensure fluency, grammar, and tone.',
    },
    {
        slug: 'transcription',
        title: 'Transcription',
        description: 'Accurate transcriptions of audio and video tailored to your formatting needs.',
    },
    {
        slug: 'interpretation',
        title: 'Interpretation',
        description: 'Real-time language interpretation for meetings, conferences, and negotiations.',
    },
    {
        slug: 'multilingual-customer-support-service',
        title: 'Multilingual Customer Support',
        description: '24/7 customer service by multilingual human agents across time zones.',
    },
    {
        slug: 'data-annotation',
        title: 'Data Annotation',
        description: 'High-quality labeled data for AI & machine learning across all formats.',
    },
    {
        slug: 'subtitling-and-voiceover',
        title: 'Subtitling & Voiceover',
        description: 'Localized subtitles and authentic voiceovers by native speakers.',
    },
    {
        slug: 'content-writing',
        title: 'Content Writing',
        description: 'SEO-optimized and brand-aligned content for blogs, products, and more.',
    },
    {
        slug: 'data-entry-management',
        title: 'Data Entry & Management',
        description: 'Accurate and confidential data processing, cataloging, and CRM updates.',
    },
    {
        slug: 'qa-testing',
        title: 'QA & Testing',
        description: 'Comprehensive language and UX testing for flawless global user experience.',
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
                    <div className="max-w-4xl mb-14">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-[#0066FF] text-[12px] font-bold tracking-widest uppercase mb-6">
                            Our Services
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] mb-6">Our Services</h1>
                        <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                            From translation to data annotation, we deliver people-powered solutions that scale with your vision.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SERVICE_CATALOG.map((service) => (
                            <article key={service.slug} className="service-card p-8 border rounded-2xl flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-[#0066FF]/10 flex items-center justify-center mb-6">
                                    <iconify-icon icon={serviceIconFor(service.slug)} className="text-2xl text-[#0066FF]"></iconify-icon>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-[var(--text-primary)]">{service.title}</h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed mb-8">{service.description}</p>
                                <Link href={resolveServiceHref(service.slug, servicePages || [])} className="mt-auto inline-flex items-center gap-2 text-[#0066FF] font-bold hover:gap-3 transition-all">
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