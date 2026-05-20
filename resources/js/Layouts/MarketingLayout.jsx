import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const HEADER_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Contact Us', href: '/contact' },
];

const FOOTER_MENU = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'About Us', href: '/about-us' },
];

const QUICK_LINKS = [
    { label: 'Privacy policy', href: '/privacy-policy' },
    { label: 'Legal Notice', href: '/legal-notice' },
];

const normalizePhone = (phone) => {
    if (!phone) {
        return '+1 (920) 349-2232';
    }

    return phone.includes('7534') ? '+1 (920) 349-2232' : phone;
};

const toTelHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`;

const getPreferredTheme = () => {
    if (typeof window === 'undefined') {
        return 'dark';
    }

    const savedTheme = window.localStorage.getItem('theme');

    return savedTheme === 'light' ? 'light' : 'dark';
};

const isActive = (url, href) => {
    if (!href || href.startsWith('http')) {
        return false;
    }

    if (href === '/') {
        return url === '/';
    }

    return url.startsWith(href);
};

const LinkOrAnchor = ({ href, className, children, ...props }) => {
    if (href?.startsWith('http')) {
        return (
            <a href={href} className={className} target="_blank" rel="noreferrer" {...props}>
                {children}
            </a>
        );
    }

    return (
        <Link href={href} className={className} {...props}>
            {children}
        </Link>
    );
};

export default function MarketingLayout({ title, children, brand, contactInfo }) {
    const { url } = usePage();
    const [theme, setTheme] = useState('dark');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const email = contactInfo?.email || 'contact@datapalace.com';
    const phone = normalizePhone(contactInfo?.phone);
    const address = contactInfo?.address || '7534 Wheeler drive orland Park Illinois 60462';

    useEffect(() => {
        const initialTheme = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
        const normalizedTheme = initialTheme === 'light' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', normalizedTheme);
        window.localStorage.setItem('theme', normalizedTheme);
        setTheme(normalizedTheme);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [url]);

    const toggleTheme = () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
        window.localStorage.setItem('theme', nextTheme);
    };

    const navLogoSrc = theme === 'light' ? '/logos/logo-horizontal-black.png' : '/logos/logo-horizontal-white.png';
    const footerLogoSrc = theme === 'light' ? '/logos/logo-horizontal-black.png' : '/logos/logo-horizontal-white.png';

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#0066FF] selection:text-white relative overflow-hidden">
                <div className="absolute inset-0 hero-gradient pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0066FF]/20 to-transparent"></div>

                <header className="fixed top-0 left-0 w-full bg-[var(--header-bg)] z-50 border-b border-[var(--border-color)]">
                    <nav className="max-w-7xl mx-auto px-6 py-2 flex items-center gap-4 lg:gap-8">
                        <Link href="/" className="flex items-center group cursor-pointer shrink-0">
                            <img src={navLogoSrc} alt={`${brand?.name ?? 'DataPalace'} logo`} className="h-[2.25rem] w-auto" loading="eager" decoding="async" />
                        </Link>

                        <div className="ml-auto flex items-center gap-3">
                            <div className="hidden lg:flex items-center gap-6 xl:gap-8 min-w-0">
                                {HEADER_ITEMS.map((item) => (
                                    <LinkOrAnchor
                                        key={item.label}
                                        href={item.href}
                                        className={`nav-link relative text-sm font-medium transition-colors whitespace-nowrap ${isActive(url, item.href) ? 'nav-link-active text-[var(--accent)]' : 'text-slate-400 hover:text-[var(--text-primary)]'}`}
                                    >
                                        {item.label}
                                    </LinkOrAnchor>
                                ))}
                            </div>

                            <button type="button" className="theme-switch-btn shrink-0" onClick={toggleTheme} aria-label="Switch theme">
                                <iconify-icon icon={theme === 'dark' ? 'lucide:sun' : 'lucide:moon'} className="theme-switch-icon"></iconify-icon>
                                <span className="theme-switch-text">{theme === 'dark' ? 'Light' : 'Dark'}</span>
                            </button>

                            <button
                                type="button"
                                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/70 text-[var(--text-primary)]"
                                onClick={() => setMobileMenuOpen((prev) => !prev)}
                                aria-label="Toggle navigation menu"
                                aria-expanded={mobileMenuOpen}
                            >
                                <iconify-icon icon={mobileMenuOpen ? 'lucide:x' : 'lucide:menu'} className="text-lg"></iconify-icon>
                            </button>
                        </div>
                    </nav>

                    {mobileMenuOpen ? (
                        <div className="lg:hidden border-t border-[var(--border-color)] bg-[var(--header-bg)]">
                            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
                                {HEADER_ITEMS.map((item) => (
                                    <LinkOrAnchor
                                        key={`mobile-${item.label}`}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`px-2 py-2 rounded-md text-sm font-medium transition-colors ${isActive(url, item.href) ? 'text-[var(--accent)] bg-[var(--accent)]/10' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]/50'}`}
                                    >
                                        {item.label}
                                    </LinkOrAnchor>
                                ))}
                            </div>
                        </div>
                    ) : null}
                </header>

                <main id="content">{children}</main>

                <footer className="bg-[var(--header-bg)] border-t border-[var(--border-color)] py-16 md:py-24 font-['Plus_Jakarta_Sans',_sans-serif]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                            <div>
                                <div className="flex items-center mb-6">
                                    <img src={footerLogoSrc} alt={`${brand?.name ?? 'DataPalace'} logo`} className="h-8 w-auto" loading="lazy" decoding="async" />
                                </div>
                                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-8 max-w-xs">
                                    Your trusted multilingual outsourcing partner. We help tech-driven companies scale globally through translation, localization, data services, and more, in 30+ languages and across all time zones.
                                </p>
                                <div className="flex items-center gap-3 text-sm">
                                    <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-link-icon">
                                        <iconify-icon icon="fa6-brands:facebook-f" className="text-sm"></iconify-icon>
                                    </a>
                                    <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="social-link-icon">
                                        <iconify-icon icon="fa6-brands:twitter" className="text-sm"></iconify-icon>
                                    </a>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-[var(--text-primary)] font-semibold text-sm mb-6 uppercase tracking-widest">Menu</h4>
                                <ul className="space-y-3 text-sm">
                                    {FOOTER_MENU.map((item) => (
                                        <li key={item.label}>
                                            <LinkOrAnchor href={item.href} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                                                {item.label}
                                            </LinkOrAnchor>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-[var(--text-primary)] font-semibold text-sm mb-6 uppercase tracking-widest">Quick Links</h4>
                                <ul className="space-y-3 text-sm">
                                    {QUICK_LINKS.map((item) => (
                                        <li key={item.label}>
                                            <LinkOrAnchor href={item.href} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                                                {item.label}
                                            </LinkOrAnchor>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-[var(--text-primary)] font-semibold text-sm mb-6 uppercase tracking-widest">Contact & Address</h4>
                                <div className="space-y-3 text-sm text-[var(--text-secondary)]">
                                    <p className="footer-contact-line"><iconify-icon icon="lucide:mail" className="footer-contact-icon"></iconify-icon><a href={`mailto:${email}`} className="contact-action-link">{email}</a></p>
                                    <p className="footer-contact-line"><iconify-icon icon="lucide:phone" className="footer-contact-icon"></iconify-icon><a href={toTelHref(phone)} className="contact-action-link">{phone}</a></p>
                                    <p className="footer-contact-line"><iconify-icon icon="lucide:map-pin" className="footer-contact-icon"></iconify-icon><span>{address}</span></p>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-[var(--border-color)] pt-10">
                            <p className="text-[var(--text-tertiary)] text-sm">&copy; All Rights Reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}