import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';

const cleanListItem = (item = '') => item.replace(/^\s*-+\s*/, '').trim();
const normalizeText = (value = '') => value.replace(/\s+/g, ' ').replace(/[.,;:!?]+$/g, '').trim().toLowerCase();

const dedupeTextItems = (items = []) => {
    const seen = new Set();

    return items.filter((item) => {
        const key = normalizeText(item);

        if (!key || seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;
    });
};

const FALLBACK_HIGHLIGHTS = [
    'We Speak Human - Everywhere.',
    'At Data Palace, we make it possible for companies to go global without losing their voice.',
    'In a world where clarity leads to connection, we help you take your content to the next level with translations that present as clear, concise, and natural sounding as when you first wrote it.',
    'Because to us language should open doors, not put up walls.',
];

const FALLBACK_VALUES = [
    '30+ language pairs, powered by native experts',
    'Industry-savvy linguists who speak your business',
    'Secure and reliable, with quality built in',
    'Flexible, client-first partnerships - we grow with you',
];

export default function About({ brand, pages, contactInfo }) {
    const about = pages?.['about-us'] ?? {};
    const highlights = dedupeTextItems(about.highlights && about.highlights.length ? about.highlights : FALLBACK_HIGHLIGHTS);
    const values = dedupeTextItems(about.listItems && about.listItems.length ? about.listItems.map(cleanListItem) : FALLBACK_VALUES);

    return (
        <MarketingLayout title="About Us" brand={brand} contactInfo={contactInfo}>
            <main className="pt-32 pb-24 md:pt-44 md:pb-32">
                <div className="max-w-7xl mx-auto px-6">
                    <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border-color)] mb-14 min-h-[380px] md:min-h-[460px]">
                        <img
                            src="/images/about-hero-team.jpg"
                            alt="Data Palace multilingual experts collaborating"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/55 to-black/35"></div>

                        <div className="relative z-10 h-full flex items-end p-8 md:p-12 lg:p-14">
                            <div className="max-w-3xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[12px] font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                                    About Data Palace
                                </div>
                                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-5">{about.title || 'About Us'}</h1>
                                <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl">
                                    We Speak Human - Everywhere. At Data Palace, we make it possible for companies to go global without losing their voice.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                        <article className="lg:col-span-7 glass-card rounded-3xl p-8 md:p-10">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] mb-6">Who We Are</h2>
                            <div className="space-y-4">
                                {highlights.map((line, index) => (
                                    <p key={`${line}-${index}`} className="text-[var(--text-secondary)] leading-relaxed">{line}</p>
                                ))}
                            </div>
                        </article>

                        <article className="lg:col-span-5 glass-card rounded-3xl p-8 md:p-10">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] mb-6">Why Brands Choose Data Palace</h2>
                            <div className="space-y-3">
                                {values.map((item) => (
                                    <p key={item} className="text-[var(--text-secondary)] border border-[var(--border-color)] rounded-xl px-4 py-3">{item}</p>
                                ))}
                            </div>
                        </article>
                    </section>

                    <div className="rounded-3xl border border-[#0066FF]/30 bg-[#0066FF]/10 p-7 md:p-9">
                        <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-3">Ready to scale smarter?</h3>
                        <p className="text-[var(--text-secondary)] mb-6">Partner with Data Palace and power your global growth today.</p>
                        <Link href="/contact" className="inline-flex px-8 py-3 bg-[#0066FF] text-white rounded-full font-bold hover:bg-[#0052cc] transition-all">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </main>
        </MarketingLayout>
    );
}