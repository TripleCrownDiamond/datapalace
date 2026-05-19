<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Feedback</title>
</head>
<body style="margin:0;padding:24px;font-family:Arial,sans-serif;background:#f4f7fb;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dbe4f0;border-radius:12px;overflow:hidden;">
        <tr>
            <td style="background:#0b1220;color:#ffffff;padding:18px 20px;font-size:18px;font-weight:700;">DataPalace - New Contact Feedback</td>
        </tr>
        <tr>
            <td style="padding:20px;">
                <p style="margin:0 0 12px 0;"><strong>Name:</strong> {{ $name }}</p>
                <p style="margin:0 0 12px 0;"><strong>Email:</strong> {{ $email }}</p>
                <p style="margin:0 0 12px 0;"><strong>Source:</strong> {{ $source ?: 'website' }}</p>
                <p style="margin:0 0 8px 0;"><strong>Message:</strong></p>
                <div style="padding:14px;border:1px solid #dbe4f0;border-radius:8px;background:#f8fbff;line-height:1.6;white-space:pre-wrap;">{{ $messageBody }}</div>
            </td>
        </tr>
    </table>
</body>
</html>