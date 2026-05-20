import { Link } from '@inertiajs/react';
import MarketingLayout from '@/Layouts/MarketingLayout';

const REGIONS = [
    ['US-East (Virginia)', 'Enterprise Tier-1', 'EN, ES, FR, PT'],
    ['EU-Central (Frankfurt)', 'Compliance Tier-1', 'DE, FR, IT, ES, PL'],
    ['Asia-SE (Singapore)', 'Scale Tier-2', 'ZH, ID, TH, VN, MS'],
    ['US-West (Oregon)', 'Edge Cluster', 'EN, KO, JP, ZH'],
    ['EU-West (Ireland)', 'Master Node', 'All European Markets'],
];

const ARCH = [
    ['lucide:server', 'Load Balancers', 'Intelligent routing based on geographic proximity and resource availability.'],
    ['lucide:cpu', 'Distributed Nodes', 'Auto-scaling compute clusters that expand instantly to meet processing spikes.'],
    ['lucide:database', 'Processing Engine', 'AI and linguistic pipelines running in parallel for operational speed.'],
    ['lucide:globe', 'Global CDN', 'Fast delivery of localized assets via a low-latency distribution network.'],
];

export default function Infrastructure({ brand, pages, servicePages, contactInfo }) {
    return (
        <MarketingLayout title="Infrastructure" brand={brand} contactInfo={contactInfo}>
            <main className="flex-1 pt-32 bg-[var(--bg-primary)]">
                <section className="max-w-7xl mx-auto px-6 mb-20 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/30 text-[#0066FF] text-[11px] font-bold tracking-widest uppercase mb-6">
                        Network Status: Operational
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] mb-6">Global Infrastructure</h1>
                    <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                        {pages?.home?.excerpt || '24/7 operations across continents. Powered by a distributed cloud architecture built for scale and precision.'}
                    </p>
                </section>

                <section className="relative max-w-6xl mx-auto px-6 mb-28 overflow-hidden">
                    <div className="absolute inset-0 hero-gradient pointer-events-none"></div>
                    <div className="relative aspect-[16/9] w-full">
                        <svg viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
                            <path d="M150,150 Q200,100 250,150 T350,150 T450,200 T600,150 T800,200" stroke="var(--accent)" strokeOpacity="0.2" strokeWidth="0.5" fill="none" />
                            <path d="M200,350 Q300,400 450,300 T700,350 T900,300" stroke="var(--accent)" strokeOpacity="0.1" strokeWidth="0.5" fill="none" />
                            <g>
                                <circle cx="200" cy="180" r="4" fill="var(--accent)" />
                                <circle cx="200" cy="180" r="12" stroke="var(--accent)" strokeOpacity="0.4" className="node-pulse" />
                                <text x="210" y="175" fill="currentColor" className="text-[var(--text-primary)]" fontSize="12" fontWeight="bold">North America</text>
                            </g>
                            <g>
                                <circle cx="500" cy="150" r="4" fill="var(--accent)" />
                                <circle cx="500" cy="150" r="12" stroke="var(--accent)" strokeOpacity="0.4" className="node-pulse" />
                                <text x="510" y="145" fill="currentColor" className="text-[var(--text-primary)]" fontSize="12" fontWeight="bold">Europe</text>
                            </g>
                            <g>
                                <circle cx="800" cy="220" r="4" fill="var(--accent)" />
                                <circle cx="800" cy="220" r="12" stroke="var(--accent)" strokeOpacity="0.4" className="node-pulse" />
                                <text x="810" y="215" fill="currentColor" className="text-[var(--text-primary)]" fontSize="12" fontWeight="bold">Asia-Pacific</text>
                            </g>
                        </svg>
                        <div className="absolute bottom-8 left-0 right-0 flex justify-between px-10 text-[10px] tracking-widest text-[var(--text-tertiary)] uppercase font-bold">
                            <span>UTC -08:00</span>
                            <span>UTC +00:00</span>
                            <span>UTC +08:00</span>
                        </div>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 mb-28">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="glass-card p-8 rounded-2xl"><iconify-icon icon="lucide:languages" className="text-3xl text-[#0066FF] mb-6"></iconify-icon><div className="text-4xl font-extrabold mb-2">30+</div><div className="font-bold mb-2">Languages</div></div>
                        <div className="glass-card p-8 rounded-2xl"><iconify-icon icon="lucide:clock" className="text-3xl text-[#0066FF] mb-6"></iconify-icon><div className="text-4xl font-extrabold mb-2">24/7</div><div className="font-bold mb-2">Operations</div></div>
                        <div className="glass-card p-8 rounded-2xl"><iconify-icon icon="lucide:users" className="text-3xl text-[#0066FF] mb-6"></iconify-icon><div className="text-4xl font-extrabold mb-2">Global</div><div className="font-bold mb-2">Teams</div></div>
                        <div className="glass-card p-8 rounded-2xl"><iconify-icon icon="lucide:activity" className="text-3xl text-[#0066FF] mb-6"></iconify-icon><div className="text-4xl font-extrabold mb-2">{servicePages?.length || 0}</div><div className="font-bold mb-2">Service Nodes</div></div>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 mb-28">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-4">Regional Points of Presence</h2>
                            <p className="text-[var(--text-secondary)] max-w-xl">We deploy linguistic nodes closest to your data origins to ensure maximum security and minimum latency.</p>
                        </div>
                        <span className="text-[#0066FF] text-sm font-bold tracking-widest uppercase">Uptime: 99.99%</span>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-[var(--border-color)]">
                        <table className="w-full text-left border-collapse bg-[var(--bg-secondary)]">
                            <thead>
                                <tr className="bg-[var(--bg-primary)] border-b border-[var(--border-color)]">
                                    <th className="p-6 text-sm font-bold uppercase tracking-widest text-[var(--text-tertiary)]">Region</th>
                                    <th className="p-6 text-sm font-bold uppercase tracking-widest text-[var(--text-tertiary)]">Node Capacity</th>
                                    <th className="p-6 text-sm font-bold uppercase tracking-widest text-[var(--text-tertiary)]">Langs Supported</th>
                                    <th className="p-6 text-sm font-bold uppercase tracking-widest text-[var(--text-tertiary)] text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-color)]">
                                {REGIONS.map((row) => (
                                    <tr key={row[0]} className="hover:bg-[var(--bg-primary)] transition-colors">
                                        <td className="p-6 text-[var(--text-primary)] font-bold">{row[0]}</td>
                                        <td className="p-6 text-[var(--text-secondary)]">{row[1]}</td>
                                        <td className="p-6 text-[var(--text-secondary)]">{row[2]}</td>
                                        <td className="p-6 text-right"><span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2"></span><span className="text-sm text-[var(--text-secondary)]">Active</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="bg-[var(--bg-secondary)] py-24 border-y border-[var(--border-color)]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-6">Enterprise-Ready Architecture</h2>
                            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">Built on high availability and distributed processing for global language operations.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {ARCH.map((item) => (
                                <div key={item[1]} className="glass-card p-8 rounded-2xl text-center group">
                                    <div className="w-16 h-16 bg-[#0066FF]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#0066FF] transition-all">
                                        <iconify-icon icon={item[0]} className="text-3xl text-[#0066FF] group-hover:text-white"></iconify-icon>
                                    </div>
                                    <h4 className="font-bold mb-2">{item[1]}</h4>
                                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item[2]}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 py-24">
                    <div className="bg-gradient-to-br from-[#0066FF]/12 to-transparent border border-[#0066FF]/30 rounded-3xl p-12 md:p-16 text-center">
                        <h2 className="text-4xl font-extrabold text-[var(--text-primary)] mb-6">Ready to Scale Globally?</h2>
                        <p className="text-[var(--text-secondary)] mb-12 max-w-xl mx-auto text-lg">{pages?.contact?.excerpt}</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/contact" className="px-10 py-4 bg-[#0066FF] text-white rounded-full font-bold text-base hover:bg-[#0052cc] hover:shadow-[0_0_25px_rgba(0,102,255,0.4)] transition-all transform active:scale-95">
                                Schedule Demo
                            </Link>
                            <Link href="/pricing" className="px-10 py-4 bg-transparent border border-[var(--btn-secondary-border)] text-[var(--text-primary)] rounded-full font-bold text-base hover:border-[var(--text-primary)] hover:bg-[#0066FF]/10 transition-all transform active:scale-95">
                                View Pricing
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </MarketingLayout>
    );
}
