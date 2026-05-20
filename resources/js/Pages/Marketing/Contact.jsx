import { useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import MarketingLayout from '@/Layouts/MarketingLayout';
import FeedbackToast from '@/Components/FeedbackToast';

const WECHAT_QR_IMAGE = 'https://datapalace.com/wp-content/uploads/2025/05/wechat-datapalace.jpg';

const normalizePhone = (phone) => {
    if (!phone) {
        return '+1 (920) 349-2232';
    }

    return phone.includes('7534') ? '+1 (920) 349-2232' : phone;
};

const toTelHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`;

const firstErrorMessage = (errors = {}) => errors.feedback || errors.name || errors.email || errors.message || 'Please review the form and try again.';

export default function Contact({ brand, contactInfo }) {
    const { flash } = usePage().props;
    const [toast, setToast] = useState(flash?.toast ?? null);
    const email = contactInfo?.email || 'contact@datapalace.com';
    const phone = normalizePhone(contactInfo?.phone);
    const address = contactInfo?.address || '7534 Wheeler drive orland Park Illinois 60462';

    const { data, setData, post, processing, errors, clearErrors, reset } = useForm({
        name: '',
        email: '',
        message: '',
        source: 'contact',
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
        <MarketingLayout title="Contact" brand={brand} contactInfo={{ email, phone, address }}>
            <main className="pt-32 pb-24 md:pt-44 md:pb-28">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="futuristic-contact rounded-3xl border border-[#0066FF]/30 p-6 md:p-8 relative overflow-hidden">
                        <div className="futuristic-grid pointer-events-none"></div>
                        <div className="scan-line pointer-events-none"></div>
                        <div className="f-orb f-orb-a pointer-events-none"></div>
                        <div className="f-orb f-orb-b pointer-events-none"></div>

                        <div className="relative z-10">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] mb-4">Let's Get Started</h1>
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
            </main>

            <FeedbackToast toast={toast} onClose={() => setToast(null)} />
        </MarketingLayout>
    );
}