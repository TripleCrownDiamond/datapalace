<?php

namespace App\Http\Controllers;

use App\Mail\ContactFeedbackMail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class MarketingController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Marketing/Home', $this->sharedProps());
    }

    public function services(): Response
    {
        return Inertia::render('Marketing/Services', $this->sharedProps());
    }

    public function solutions(): Response
    {
        return Inertia::render('Marketing/Solutions', $this->sharedProps());
    }

    public function infrastructure(): Response
    {
        return Inertia::render('Marketing/Infrastructure', $this->sharedProps());
    }

    public function pricing(): Response
    {
        return Inertia::render('Marketing/Pricing', $this->sharedProps());
    }

    public function industries(): Response
    {
        return Inertia::render('Marketing/Industries', $this->sharedProps());
    }

    public function about(): Response
    {
        return Inertia::render('Marketing/About', $this->sharedProps());
    }

    public function contact(): Response
    {
        return Inertia::render('Marketing/Contact', $this->sharedProps());
    }

    public function privacyPolicy(): Response
    {
        return Inertia::render('Marketing/PrivacyPolicy', $this->sharedProps());
    }

    public function legalNotice(): Response
    {
        return Inertia::render('Marketing/LegalNotice', $this->sharedProps());
    }

    public function submitFeedback(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc,dns', 'max:190'],
            'message' => ['required', 'string', 'max:3000'],
            'source' => ['nullable', 'string', 'max:40'],
        ]);

        $recipient = config('mail.feedback_to', config('mail.from.address', 'contact@datapalace.com'));

        try {
            Mail::to($recipient)->send(new ContactFeedbackMail($validated));
        } catch (Throwable $e) {
            report($e);

            return back()
                ->withInput()
                ->withErrors(['feedback' => 'We could not send your message right now. Please try again in a moment.'])
                ->with('toast', [
                    'type' => 'error',
                    'message' => 'Message not sent. Please retry in a few seconds.',
                ]);
        }

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Message sent successfully. Our team will contact you soon.',
        ]);
    }

    public function service(string $slug): Response
    {
        $content = $this->content();
        $service = collect($content['servicePages'] ?? [])->firstWhere('slug', $slug);

        abort_unless($service, 404);

        return Inertia::render('Marketing/ServiceDetail', [
            ...$this->sharedProps($content),
            'service' => $service,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function sharedProps(?array $content = null): array
    {
        $data = $content ?? $this->content();

        return [
            'brand' => Arr::get($data, 'brand', ['name' => 'DataPalace', 'tagline' => 'Global language operations.']),
            'navigation' => Arr::get($data, 'navigation', []),
            'pages' => Arr::get($data, 'pages', []),
            'servicePages' => Arr::get($data, 'servicePages', []),
            'industries' => Arr::get($data, 'industries', []),
            'contactInfo' => Arr::get($data, 'contact', []),
            'generatedAt' => Arr::get($data, 'generatedAt'),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function content(): array
    {
        $path = storage_path('app/datapalace-content.json');

        if (! file_exists($path)) {
            return [];
        }

        $decoded = json_decode((string) file_get_contents($path), true);

        return is_array($decoded) ? $decoded : [];
    }
}