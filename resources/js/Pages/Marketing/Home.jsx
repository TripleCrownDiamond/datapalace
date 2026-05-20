import { Link, useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import MarketingLayout from '@/Layouts/MarketingLayout';
import PremiumHero from '@/Components/PremiumHero';
import FeedbackToast from '@/Components/FeedbackToast';
import { serviceIconFor } from '@/lib/content';

const ABOUT_PARAGRAPHS = [
    'At Data Palace, we facilitate global expansion of technology-enabled businesses with efficient, people-focused outsourcing in translation and localization, content development, data annotation and more.',
    'With 30+ languages and several time zones represented in the team, we assist you in transcending barriers and establishing trust with cultures. Whether you are starting in new markets or overseeing multilingual operations, we fit in with your workflow and enhance your global voice.',
    'We believe in partnership, transparency and long-term value. Because behind each great product is a message that resonates in every language.',
    'Break borders, not your workflow. Team up with Data Palace and let your message speak every language, everywhere.',
    'Ready to scale smarter? Partner with Data Palace and power your global growth today.',
];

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

const STEP_CONTENT = [
    {
        title: 'Tell Us Your Needs',
        text: 'Share your content, goals, and timeline.',
    },
    {
        title: 'Get a Custom Proposal',
        text: 'Receive a tailored solution that aligns with your industry, tools, and scale.',
    },
    {
        title: 'Launch and Collaborate',
        text: 'We integrate into your system, keep you updated, and ensure delivery with precision.',
    },
    {
        title: 'Grow Together',
        text: 'As your needs evolve, we scale with you while maintaining linguistic and operational excellence.',
    },
];

const INDUSTRY_PILLS = [
    'General',
    'iGaming & Video Games',
    'Automotive',
    'Telecommunications',
    'Media & Entertainment',
    'Tourism',
    'Technical',
    'Finance & Banking',
    'Engineering',
    'Software and IT',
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

const WECHAT_QR_IMAGE = 'https://datapalace.com/wp-content/uploads/2025/05/wechat-datapalace.jpg';

const resolveServiceHref = (slug, servicePages = []) => {
    const found = servicePages.find((item) => item.slug === slug);

    return found ? `/services/${found.slug}` : '/services';
};

const normalizePhone = (phone) => {
    if (!phone) {
        return '+1 (920) 349-2232';
    }

    if (phone.includes('7534')) {
        return '+1 (920) 349-2232';
    }

    return phone;
};

const toTelHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`;

const firstErrorMessage = (errors = {}) => errors.feedback || errors.name || errors.email || errors.message || 'Please review the form and try again.';

export default function Home({ brand, servicePages, contactInfo }) {
    const { flash } = usePage().props;
    const [toast, setToast] = useState(flash?.toast ?? null);
    const email = contactInfo?.email || 'contact@datapalace.com';
    const phone = normalizePhone(contactInfo?.phone);
    const address = contactInfo?.address || '7534 Wheeler drive orland Park Illinois 60462';

    const { data, setData, post, processing, errors, clearErrors, reset } = useForm({
        name: '',
        email: '',
        message: '',
        source: 'home',
    });

    useEffect(() => {
        if (flash?.toast) {
            setToast(flash.toast);
        }
    }, [flash?.toast?.message, flash?.toast?.type]);

    useEffect(() => {
        if (!toast) {
            return undefined;
        }

        const timeout = setTimeout(() => setToast(null), 4200);

        return () => clearTimeout(timeout);
    }, [toast]);

    const submitFeedback = (event) => {
        event.preventDefault();
        clearErrors();

        post('/contact-feedback', {
            preserveScroll: true,
            onSuccess: () => {
                reset('name', 'email', 'message');
            },
            onError: (formErrors) => {
                setToast({ type: 'error', message: firstErrorMessage(formErrors) });
            },
        });
    };

    return (
        <MarketingLayout title="Home" brand={brand} contactInfo={{ email, phone, address }}>
            <PremiumHero />

            <section className="pb-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="industry-marquee-shell">
                        <div className="industry-marquee-track">
                            {[0, 1].map((loop) => (
                                <div key={loop} className="industry-marquee-row">
                                    {INDUSTRY_PILLS.map((item) => (
                                        <span key={`${loop}-${item}`} className="industry-pill-chip">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-14">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 md:p-8 about-shell">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-5 about-col-left">
                                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0066FF] mb-4">About DataPalace</p>
                                <h3 className="text-xl md:text-3xl font-extrabold text-[var(--text-primary)] mb-5">We're more than a service provider , we are your outsourced partner in multiple languages.</h3>
                                <Link href="/contact" className="inline-flex px-6 py-2.5 bg-[#0066FF] text-white rounded-full font-bold hover:bg-[#0052cc] transition-all">
                                    Contact Us
                                </Link>
                            </div>

                            <div className="lg:col-span-7 space-y-3">
                                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                                    <p key={paragraph} className="about-line text-sm md:text-base text-[var(--text-secondary)] leading-relaxed" style={{ animationDelay: `${idx * 120}ms` }}>
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-14">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-8">
                        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-2">Our Services</h2>
                        <p className="text-sm text-[var(--text-secondary)]">People-powered solutions designed to scale fast.</p>
                    </div>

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
                </div>
            </section>

            <section className="pb-14">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-8">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] mb-3">Partnering Made Simple</h2>
                        <p className="text-[var(--text-secondary)]">We adapt to your workflows and become your multilingual extension, wherever your market is.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 partnering-grid">
                        {STEP_CONTENT.map((step, idx) => (
                            <article key={step.title} className="glass-card partner-step-card rounded-2xl p-5">
                                <div className="partner-step-index text-[#0066FF] text-2xl font-extrabold mb-2">{idx + 1}</div>
                                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{step.title}</h3>
                                <p className="text-sm text-[var(--text-secondary)]">{`-> ${step.text}`}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="futuristic-contact rounded-3xl border border-[#0066FF]/30 p-6 md:p-8 relative overflow-hidden">
                        <div className="futuristic-grid pointer-events-none"></div>
                        <div className="scan-line pointer-events-none"></div>
                        <div className="f-orb f-orb-a pointer-events-none"></div>
                        <div className="f-orb f-orb-b pointer-events-none"></div>

                        <div className="relative z-10">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] mb-4">Let's Get Started</h2>
                                <p className="text-[var(--text-secondary)] mb-5">Scan this QR code to chat on WeChat.</p>

                                <div className="grid grid-cols-[140px_minmax(0,1fr)] gap-4 mb-8 items-start">
                                    <div className="qr-real-card contact-qr-card rounded-xl border border-[#0066FF]/30 p-2">
                                        <img
                                            src={WECHAT_QR_IMAGE}
                                            alt="DataPalace WeChat QR code"
                                            className="qr-real-image"
                                            loading="lazy"
                                            decoding="async"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                    <div className="space-y-2 text-sm text-[var(--text-secondary)] min-w-0">
                                        <p className="contact-meta-line"><iconify-icon icon="lucide:mail" className="contact-meta-icon"></iconify-icon><a href={`mailto:${email}`} className="contact-action-link">{email}</a></p>
                                        <p className="contact-meta-line"><iconify-icon icon="lucide:phone" className="contact-meta-icon"></iconify-icon><a href={toTelHref(phone)} className="contact-action-link">{phone}</a></p>
                                        <p className="contact-meta-line"><iconify-icon icon="lucide:map-pin" className="contact-meta-icon"></iconify-icon><span>{address}</span></p>
                                    </div>
                                </div>

                                <form className="contact-form-shell space-y-4 w-full" onSubmit={submitFeedback}>
                                    <input type="hidden" value={data.source} readOnly />
                                    <div className="contact-field-wrap">
                                        <label className="contact-field-label">Name</label>
                                        <input
                                            type="text"
                                            className="contact-field-input"
                                            placeholder="Name"
                                            value={data.name}
                                            onChange={(event) => setData('name', event.target.value)}
                                        />
                                        {errors.name ? <p className="contact-field-error">{errors.name}</p> : null}
                                    </div>
                                    <div className="contact-field-wrap">
                                        <label className="contact-field-label">Email</label>
                                        <input
                                            type="email"
                                            className="contact-field-input"
                                            placeholder="Email"
                                            value={data.email}
                                            onChange={(event) => setData('email', event.target.value)}
                                        />
                                        {errors.email ? <p className="contact-field-error">{errors.email}</p> : null}
                                    </div>
                                    <div className="contact-field-wrap">
                                        <label className="contact-field-label">Message</label>
                                        <textarea
                                            className="contact-field-input contact-message resize-none"
                                            placeholder="Message"
                                            value={data.message}
                                            onChange={(event) => setData('message', event.target.value)}
                                        ></textarea>
                                        {errors.message ? <p className="contact-field-error">{errors.message}</p> : null}
                                    </div>
                                    <button type="submit" className="contact-send-btn" disabled={processing}>
                                        {processing ? 'Sending...' : 'Send'}
                                        <iconify-icon icon="lucide:send" className="text-base"></iconify-icon>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FeedbackToast toast={toast} onClose={() => setToast(null)} />
        </MarketingLayout>
    );
}