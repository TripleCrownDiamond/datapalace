import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';

const WECHAT_QR_IMAGE = 'https://datapalace.com/wp-content/uploads/2025/05/wechat-datapalace.jpg';

const normalizePhone = (phone) => {
    if (!phone) {
        return '+1 (920) 349-2232';
    }

    return phone.includes('7534') ? '+1 (920) 349-2232' : phone;
};

export default function ServiceDetail({ brand, navigation, pages, servicePages, service, contactInfo }) {
    const email = contactInfo?.email || 'contact@datapalace.com';
    const phone = normalizePhone(contactInfo?.phone);
    const address = contactInfo?.address || '7534 Wheeler drive orland Park Illinois 60462';

    return (
        <MarketingLayout title={service?.title || 'Service'} brand={brand} navigation={navigation} servicePages={servicePages} contactInfo={contactInfo}>
            <section className="pt-40 md:pt-44 lg:pt-48">
                <div className="mx-auto max-w-7xl px-6 pb-16">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Service detail</p>
                    <h1 className="mt-4 max-w-4xl font-['Sora'] text-4xl font-bold text-[var(--text-primary)] md:text-6xl">{service?.title}</h1>
                    <p className="mt-6 max-w-3xl text-lg text-[var(--text-secondary)]">{service?.excerpt}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="/contact" className="rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-bold uppercase tracking-[0.13em] text-white">
                            Contact us
                        </Link>
                        <Link href="/services" className="rounded-full border border-[var(--border-color)] px-7 py-3 text-sm font-bold uppercase tracking-[0.13em] text-[var(--text-primary)]">
                            Back to services
                        </Link>
                    </div>
                </div>
            </section>

            <section className="pb-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid gap-5 lg:grid-cols-2">
                        {(service?.highlights ?? []).map((item, index) => (
                            <article key={`${item}-${index}`} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
                                <p className="text-[var(--text-secondary)]">{item}</p>
                            </article>
                        ))}
                    </div>

                    <article className="mt-8 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-7">
                        <h2 className="font-['Sora'] text-2xl font-semibold text-[var(--text-primary)]">Overview</h2>
                        <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">{service?.summary}</p>
                    </article>

                    <section className="mt-10 rounded-3xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 p-6 md:p-8">
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                            <div className="xl:col-span-7">
                                <h3 className="font-['Sora'] text-2xl md:text-3xl font-semibold text-[var(--text-primary)]">Plan your multilingual rollout with confidence.</h3>
                                <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">
                                    {pages?.contact?.excerpt || 'Tell us your target markets, timeline, and content scope. We will craft a clear execution plan with quality checkpoints and reliable delivery.'}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link href="/contact" className="inline-flex rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-bold uppercase tracking-[0.13em] text-white">
                                        Start now
                                    </Link>
                                    <Link href="/contact" className="inline-flex rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/80 px-7 py-3 text-sm font-bold uppercase tracking-[0.13em] text-[var(--text-primary)]">
                                        Talk to an expert
                                    </Link>
                                </div>
                            </div>

                            <div className="xl:col-span-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/85 p-4 md:p-5">
                                <h4 className="text-base font-bold text-[var(--text-primary)]">Let's Build Your Rollout.</h4>
                                <p className="mt-1 text-sm text-[var(--text-secondary)]">Share your goals and deadlines. Our team will reply with a tailored, practical plan for your launch.</p>

                                <div className="mt-4 grid grid-cols-[140px_minmax(0,1fr)] gap-4 items-start">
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
                                        <p>Scan to chat on WeChat, or use the contact details below.</p>
                                        <p className="contact-meta-line"><iconify-icon icon="lucide:mail" className="contact-meta-icon"></iconify-icon><span>{email}</span></p>
                                        <p className="contact-meta-line"><iconify-icon icon="lucide:phone" className="contact-meta-icon"></iconify-icon><span>{phone}</span></p>
                                        <p className="contact-meta-line"><iconify-icon icon="lucide:map-pin" className="contact-meta-icon"></iconify-icon><span>{address}</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </section>
        </MarketingLayout>
    );
}