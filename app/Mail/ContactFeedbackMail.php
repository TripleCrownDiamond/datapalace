<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactFeedbackMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * @param array<string, string|null> $payload
     */
    public function __construct(public array $payload)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Website Contact Feedback',
            replyTo: [
                new Address(
                    $this->payload['email'] ?? 'no-reply@datapalace.com',
                    $this->payload['name'] ?? 'Website Visitor'
                ),
            ],
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.contact-feedback',
            with: [
                'name' => $this->payload['name'] ?? '',
                'email' => $this->payload['email'] ?? '',
                'messageBody' => $this->payload['message'] ?? '',
                'source' => $this->payload['source'] ?? '',
            ],
        );
    }

    /**
     * @return array<int, string>
     */
    public function attachments(): array
    {
        return [];
    }
}