export default function FeedbackToast({ toast, onClose }) {
    if (!toast?.message) {
        return null;
    }

    const isSuccess = toast.type === 'success';

    return (
        <div className={`feedback-toast ${isSuccess ? 'feedback-toast-success' : 'feedback-toast-error'}`} role="status" aria-live="polite">
            <div className="feedback-toast-body">
                <iconify-icon icon={isSuccess ? 'lucide:check-circle-2' : 'lucide:alert-triangle'} className="feedback-toast-icon"></iconify-icon>
                <p className="feedback-toast-message">{toast.message}</p>
            </div>
            <button type="button" className="feedback-toast-close" onClick={onClose} aria-label="Close feedback">
                <iconify-icon icon="lucide:x" className="text-sm"></iconify-icon>
            </button>
        </div>
    );
}