import MarketingLayout from '@/Layouts/MarketingLayout';

export default function LegalNotice({ brand, contactInfo }) {
    return (
        <MarketingLayout title="Legal Notice" brand={brand} contactInfo={contactInfo}>
            <main className="pt-32 pb-24 md:pt-40 md:pb-28">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="mb-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-[#0066FF] text-[12px] font-bold tracking-widest uppercase mb-6">
                            Legal
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">Legal Notice</h1>
                        <p className="text-[var(--text-secondary)]">Official legal information for Data Palace.</p>
                    </div>

                    <section className="glass-card rounded-3xl p-8 md:p-10 space-y-8">
                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Company</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">Data Palace provides multilingual outsourcing services including translation, localization, content operations, and data services.</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Contact Information</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">Email: <a href="mailto:contact@datapalace.com" className="contact-action-link">contact@datapalace.com</a></p>
                            <p className="text-[var(--text-secondary)] leading-relaxed">Phone: <a href="tel:+19203492232" className="text-[#0066FF] hover:underline">+1 (920) 349-2232</a></p>
                            <p className="text-[var(--text-secondary)] leading-relaxed">Address: 7534 Wheeler drive orland Park Illinois 60462</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Intellectual Property</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">All content, branding elements, and materials on this website are protected by applicable intellectual property laws. Any unauthorized use is prohibited.</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Liability</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">Data Palace makes reasonable efforts to keep website information accurate and up to date but cannot guarantee the absence of omissions, errors, or temporary service interruptions.</p>
                        </article>
                    </section>
                </div>
            </main>
        </MarketingLayout>
    );
}