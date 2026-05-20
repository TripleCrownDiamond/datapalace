import { Link } from '@inertiajs/react';
import { useRef, useState } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function PremiumHero() {
    const sectionRef = useRef(null);
    const [pointer, setPointer] = useState({ x: 0, y: 0 });

    const handleMouseMove = (event) => {
        if (!sectionRef.current) {
            return;
        }

        const rect = sectionRef.current.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        setPointer({
            x: clamp(nx, -1, 1),
            y: clamp(ny, -1, 1),
        });
    };

    const handleMouseLeave = () => {
        setPointer({ x: 0, y: 0 });
    };

    const sceneStyle = {
        transform: `translate3d(${pointer.x * 12}px, ${pointer.y * 10}px, 0) rotateY(${pointer.x * 5}deg) rotateX(${pointer.y * -3}deg)`,
    };

    const glowStyle = {
        transform: `translate3d(${pointer.x * 22}px, ${pointer.y * 16}px, 0)`,
    };

    const tagAStyle = {
        transform: `translate3d(${pointer.x * 10}px, ${pointer.y * 7}px, 0)`,
    };

    const tagBStyle = {
        transform: `translate3d(${pointer.x * -8}px, ${pointer.y * 9}px, 0)`,
    };

    const tagCStyle = {
        transform: `translate3d(${pointer.x * 6}px, ${pointer.y * -8}px, 0)`,
    };

    const tagDStyle = {
        transform: `translate3d(${pointer.x * -6}px, ${pointer.y * -6}px, 0)`,
    };

    const tagEStyle = {
        transform: `translate3d(${pointer.x * 7}px, ${pointer.y * 6}px, 0)`,
    };

    return (
        <>
            <section
                ref={sectionRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative pt-36 lg:pt-24 min-h-screen flex items-center"
            >
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center w-full">
                    <div className="lg:col-span-7 flex flex-col items-start z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-[#0066FF] text-[12px] font-bold tracking-widest uppercase mb-8">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF] node-pulse"></span>
                            DataPalace
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-[var(--text-primary)] mb-8">
                            Translate. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--text-primary)] via-[var(--text-primary)] to-[#0066FF]">Localize.</span> Scale.
                        </h1>

                        <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-normal leading-relaxed mb-6 max-w-2xl">
                            Language services for companies ready to grow beyond borders.
                        </p>

                        <p className="text-[var(--text-secondary)] leading-relaxed mb-12 max-w-2xl">
                            At Data Palace, we help tech-enabled companies scale globally with expert translation, localization, content creation, data annotation & multilingual support.
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                            <Link
                                href="/contact"
                                className="px-10 py-4 bg-[#0066FF] text-white rounded-full font-bold text-base hover:bg-[#0052cc] hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all duration-300 text-center"
                            >
                                Start Your Global Journey
                            </Link>
                            <Link
                                href="/services"
                                className="px-10 py-4 bg-transparent border border-[var(--btn-secondary-border)] text-[var(--text-primary)] rounded-full font-bold text-base hover:border-[var(--text-primary)] hover:bg-[var(--text-primary)]/5 transition-all duration-300 text-center group flex items-center justify-center gap-2"
                            >
                                Our Services
                                <iconify-icon icon="lucide:arrow-right" className="group-hover:translate-x-1 transition-transform"></iconify-icon>
                            </Link>
                        </div>

                        <div className="mt-16 flex flex-col gap-5 w-full max-w-3xl">
                            <p className="text-[10px] font-semibold tracking-[0.25em] text-slate-500 uppercase">Success & Quality Guarantees</p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/70 px-4 py-3">
                                    <div className="flex items-center gap-2 mb-1 text-[#0066FF]">
                                        <iconify-icon icon="lucide:badge-check" className="text-base"></iconify-icon>
                                        <span className="text-[11px] uppercase tracking-widest font-bold">Accuracy</span>
                                    </div>
                                    <p className="text-sm font-semibold text-[var(--text-primary)]">99.9% Linguistic Accuracy</p>
                                </div>
                                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/70 px-4 py-3">
                                    <div className="flex items-center gap-2 mb-1 text-[#0066FF]">
                                        <iconify-icon icon="lucide:clock-3" className="text-base"></iconify-icon>
                                        <span className="text-[11px] uppercase tracking-widest font-bold">Delivery</span>
                                    </div>
                                    <p className="text-sm font-semibold text-[var(--text-primary)]">On-time Delivery</p>
                                </div>
                                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/70 px-4 py-3">
                                    <div className="flex items-center gap-2 mb-1 text-[#0066FF]">
                                        <iconify-icon icon="lucide:shield-check" className="text-base"></iconify-icon>
                                        <span className="text-[11px] uppercase tracking-widest font-bold">Quality</span>
                                    </div>
                                    <p className="text-sm font-semibold text-[var(--text-primary)]">Multi-layer QA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 relative h-[500px] lg:h-[700px] flex items-center justify-center hero-mouse-area">
                        <div style={glowStyle} className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0066FF]/5 to-transparent rounded-full blur-3xl opacity-20 hero-mouse-layer"></div>

                        <div style={sceneStyle} className="relative w-full h-full flex items-center justify-center hero-mouse-layer">
                            <div className="absolute w-[80%] h-[80%] border rounded-full animate-orbit hero-orbit-ring"></div>
                            <div className="absolute w-[60%] h-[60%] border rounded-full animate-orbit-reverse hero-orbit-ring-secondary"></div>

                            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
                                <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full hero-globe-svg">
                                    <path d="M200 10C304.934 10 390 95.0659 390 200C390 304.934 304.934 390 200 390C95.0659 390 10 304.934 10 200C10 95.0659 95.0659 10 200 10Z" stroke="var(--globe-grid)" strokeWidth="1" />
                                    <path d="M200 10V390" stroke="var(--globe-grid)" strokeWidth="1" />
                                    <path d="M10 200H390" stroke="var(--globe-grid)" strokeWidth="1" />
                                    <ellipse cx="200" cy="200" rx="190" ry="70" stroke="var(--globe-grid)" strokeWidth="1" />
                                    <ellipse cx="200" cy="200" rx="190" ry="130" stroke="#0066FF" strokeOpacity="0.3" strokeWidth="1" />
                                    <ellipse cx="200" cy="200" rx="70" ry="190" stroke="var(--globe-grid)" strokeWidth="1" />

                                    <g className="node-pulse" style={{ animationDelay: '0s' }}>
                                        <circle cx="320" cy="120" r="3" fill="#0066FF" />
                                        <circle cx="320" cy="120" r="8" stroke="#0066FF" strokeOpacity="0.4" />
                                        <line x1="320" y1="120" x2="200" y2="200" stroke="var(--globe-grid)" />
                                    </g>
                                    <g className="node-pulse" style={{ animationDelay: '1.2s' }}>
                                        <circle cx="80" cy="150" r="3" fill="#0066FF" />
                                        <circle cx="80" cy="150" r="8" stroke="#0066FF" strokeOpacity="0.4" />
                                        <line x1="80" y1="150" x2="200" y2="200" stroke="var(--globe-grid)" />
                                    </g>
                                    <g className="node-pulse" style={{ animationDelay: '0.7s' }}>
                                        <circle cx="240" cy="340" r="3" fill="#0066FF" />
                                        <circle cx="240" cy="340" r="8" stroke="#0066FF" strokeOpacity="0.4" />
                                        <line x1="240" y1="340" x2="200" y2="200" stroke="var(--globe-grid)" />
                                    </g>
                                    <g className="node-pulse" style={{ animationDelay: '2.1s' }}>
                                        <circle cx="120" cy="280" r="3" fill="#0066FF" />
                                        <circle cx="120" cy="280" r="8" stroke="#0066FF" strokeOpacity="0.4" />
                                        <line x1="120" y1="280" x2="200" y2="200" stroke="var(--globe-grid)" />
                                    </g>
                                </svg>

                                <div style={tagAStyle} className="hero-tag-wrap">
                                    <div
                                        className="absolute top-1/4 right-0 hero-tag-chip px-3 py-1.5 rounded-sm flex items-center gap-2 shadow-2xl animate-bounce"
                                        style={{ animationDuration: '4s' }}
                                    >
                                        <span className="text-[10px] font-bold text-[#0066FF]">FR</span>
                                        <span className="text-[10px] text-[var(--text-secondary)]">French</span>
                                    </div>
                                </div>
                                <div style={tagBStyle} className="hero-tag-wrap">
                                    <div
                                        className="absolute bottom-1/3 left-0 hero-tag-chip px-3 py-1.5 rounded-sm flex items-center gap-2 shadow-2xl animate-bounce"
                                        style={{ animationDuration: '5s', animationDelay: '1s' }}
                                    >
                                        <span className="text-[10px] font-bold text-[#0066FF]">PL</span>
                                        <span className="text-[10px] text-[var(--text-secondary)]">Polish</span>
                                    </div>
                                </div>
                                <div style={tagCStyle} className="hero-tag-wrap">
                                    <div
                                        className="absolute top-1/2 left-1/4 hero-tag-chip px-3 py-1.5 rounded-sm flex items-center gap-2 shadow-2xl animate-bounce"
                                        style={{ animationDuration: '6s', animationDelay: '0.5s' }}
                                    >
                                        <span className="text-[10px] font-bold text-[#0066FF]">IT</span>
                                        <span className="text-[10px] text-[var(--text-secondary)]">Italian</span>
                                    </div>
                                </div>
                                <div style={tagDStyle} className="hero-tag-wrap">
                                    <div
                                        className="absolute top-8 left-1/2 -translate-x-1/2 hero-tag-chip px-3 py-1.5 rounded-sm flex items-center gap-2 shadow-2xl animate-bounce"
                                        style={{ animationDuration: '5.8s', animationDelay: '0.8s' }}
                                    >
                                        <span className="text-[10px] font-bold text-[#0066FF]">PT-EU</span>
                                        <span className="text-[10px] text-[var(--text-secondary)]">Portuguese (EU)</span>
                                    </div>
                                </div>
                                <div style={tagEStyle} className="hero-tag-wrap">
                                    <div
                                        className="absolute bottom-10 right-10 hero-tag-chip px-3 py-1.5 rounded-sm flex items-center gap-2 shadow-2xl animate-bounce"
                                        style={{ animationDuration: '6.3s', animationDelay: '1.1s' }}
                                    >
                                        <span className="text-[10px] font-bold text-[#0066FF]">PT-BR</span>
                                        <span className="text-[10px] text-[var(--text-secondary)]">Portuguese (BR)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="hero-scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
                <div className="w-px h-12 bg-gradient-to-b from-[#0066FF] to-transparent"></div>
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
            </div>
        </>
    );
}