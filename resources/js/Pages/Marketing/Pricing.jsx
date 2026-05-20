import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';

const FAQS = [
    {
        q: 'What payment methods do you accept?',
        a: 'We accept major credit cards, wire transfers, and localized payment options for international enterprise clients.',
    },
    {
        q: 'Can I change plans anytime?',
        a: 'Yes, upgrades are immediate and downgrades are applied at the end of the billing cycle.',
    },
    {
        q: 'Is there a free trial?',
        a: 'A 14-day trial is available for the Professional workflow with a scoped pilot volume.',
    },
];

export default function Pricing({ brand, pages, servicePages, contactInfo }) {
    return (
        <MarketingLayout title="Pricing" brand={brand} contactInfo={contactInfo}>
            <main className="relative pt-40 pb-24 md:pt-52 md:pb-32">
                <section className="max-w-7xl mx-auto px-6 text-center mb-20 md:mb-28">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-[#0066FF] text-[11px] font-bold tracking-widest uppercase mb-6">Pricing & Plans</div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] mb-6">Simple, transparent pricing.</h1>
                    <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">Predictable pricing for global operations built to grow with your language and data needs.</p>
                </section>

                <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-28">
                    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-8 md:p-10 rounded-[32px] flex flex-col shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-2 duration-300">
                        <div className="mb-8">
                            <h3 className="text-[var(--text-primary)] text-xl font-bold mb-2">Starter</h3>
                            <p className="text-[var(--text-secondary)] text-sm mb-6">Essential tools for growing teams and startups.</p>
                            <div className="flex items-baseline gap-1"><span className="text-4xl font-extrabold text-[var(--text-primary)]">$2,500</span><span className="text-[var(--text-secondary)] font-medium">/mo</span></div>
                        </div>
                        <ul className="space-y-4 mb-10 text-sm flex-1">
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">10+ Languages</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">50K Words / month</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">Basic Quality Assurance</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">Email Support</span></li>
                        </ul>
                        <Link href="/contact" className="w-full py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[#0066FF]/40 text-[var(--text-primary)] rounded-full font-bold text-center transition-all">Get Started</Link>
                    </div>

                    <div className="relative bg-[var(--bg-secondary)] border border-[#0066FF]/40 p-8 md:p-10 rounded-[32px] flex flex-col shadow-[0_0_40px_-10px_rgba(0,102,255,0.2)] transition-transform hover:-translate-y-2 duration-300 md:scale-105 z-10">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#0066FF] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-full">Recommended</div>
                        <div className="mb-8">
                            <h3 className="text-[var(--text-primary)] text-xl font-bold mb-2">Professional</h3>
                            <p className="text-[var(--text-secondary)] text-sm mb-6">Advanced infrastructure for world-class products.</p>
                            <div className="flex items-baseline gap-1"><span className="text-4xl font-extrabold text-[var(--text-primary)]">$7,500</span><span className="text-[var(--text-secondary)] font-medium">/mo</span></div>
                        </div>
                        <ul className="space-y-4 mb-10 text-sm flex-1">
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-primary)] font-semibold">30+ Languages</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-primary)] font-semibold">250K Words / month</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-primary)] font-semibold">Advanced QA & Validation</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-primary)] font-semibold">Priority Support Access</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-primary)] font-semibold">API & Workflow Access</span></li>
                        </ul>
                        <Link href="/contact" className="w-full py-4 bg-[#0066FF] hover:bg-[#0052cc] text-white rounded-full font-bold text-center transition-all shadow-[0_0_20px_rgba(0,102,255,0.3)]">Start Trial</Link>
                    </div>

                    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-8 md:p-10 rounded-[32px] flex flex-col shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-2 duration-300">
                        <div className="mb-8">
                            <h3 className="text-[var(--text-primary)] text-xl font-bold mb-2">Enterprise</h3>
                            <p className="text-[var(--text-secondary)] text-sm mb-6">Custom scale for global enterprise operations.</p>
                            <div className="flex items-baseline gap-1"><span className="text-4xl font-extrabold text-[var(--text-primary)]">Custom</span></div>
                        </div>
                        <ul className="space-y-4 mb-10 text-sm flex-1">
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">30+ Languages</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">Unlimited Capacity</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">24/7 Dedicated Support</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">Custom Integrations & SLA</span></li>
                            <li className="flex items-start gap-3"><iconify-icon icon="lucide:check" className="text-[#0066FF] mt-0.5"></iconify-icon><span className="text-[var(--text-secondary)]">All {servicePages?.length || 0} service modules</span></li>
                        </ul>
                        <Link href="/contact" className="w-full py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 rounded-full font-bold text-center transition-all">Contact Sales</Link>
                    </div>
                </section>

                <section className="max-w-3xl mx-auto px-6 mb-24 md:mb-36">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-4">Frequently Asked Questions</h2>
                        <p className="text-[var(--text-secondary)]">Everything you need to know about plans and billing.</p>
                    </div>
                    <div className="space-y-4">
                        {FAQS.map((item) => (
                            <details key={item.q} className="group bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl overflow-hidden">
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                                    <span className="text-[var(--text-primary)] font-semibold">{item.q}</span>
                                    <iconify-icon icon="lucide:chevron-down" className="text-[var(--text-secondary)] transition-transform"></iconify-icon>
                                </summary>
                                <div className="p-6 pt-0 text-[var(--text-secondary)] leading-relaxed">{item.a}</div>
                            </details>
                        ))}
                    </div>
                </section>
            </main>
        </MarketingLayout>
    );
}
