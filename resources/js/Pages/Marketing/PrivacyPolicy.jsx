import MarketingLayout from '@/Layouts/MarketingLayout';

export default function PrivacyPolicy({ brand, contactInfo }) {
    return (
        <MarketingLayout title="Privacy Policy" brand={brand} contactInfo={contactInfo}>
            <main className="pt-32 pb-24 md:pt-40 md:pb-28">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="mb-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-[#0066FF] text-[12px] font-bold tracking-widest uppercase mb-6">
                            Legal
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">Privacy Policy</h1>
                        <p className="text-[var(--text-secondary)]">Last updated: {new Date().getFullYear()}</p>
                    </div>

                    <section className="glass-card rounded-3xl p-8 md:p-10 space-y-8">
                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">1. Information We Collect</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">We collect the details you submit through our contact forms, including name, email address, and message content. We may also collect standard technical information required to keep our services secure and operational.</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">2. How We Use Your Information</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">We use your information to respond to inquiries, deliver requested services, improve user experience, and maintain communication related to your project or request.</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">3. Data Protection</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">We implement reasonable technical and organizational safeguards to protect your data from unauthorized access, disclosure, alteration, or destruction.</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">4. Data Sharing</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">We do not sell your personal data. Information may be shared only when necessary to deliver requested services, comply with legal obligations, or protect legitimate business interests.</p>
                        </article>

                        <article className="space-y-3">
                            <h2 className="text-2xl font-bold text-[var(--text-primary)]">5. Contact</h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed">For privacy-related questions, contact us at <a href="mailto:contact@datapalace.com" className="text-[#0066FF] hover:underline">contact@datapalace.com</a>.</p>
                        </article>
                    </section>
                </div>
            </main>
        </MarketingLayout>
    );
}