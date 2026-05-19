# Hostinger Deploy (public_html root)

This project can be deployed with files at the root of `public_html`.

## 1) Push code with built assets

Built assets are tracked in `public/build`.

Run locally before push:

```bash
npm ci
npm run build
```

Then commit and push.

## 2) Upload to Hostinger

Place the full project in `public_html`.

## 3) Make Laravel run from `public_html` root

Because Laravel defaults to `public/index.php`, do this on Hostinger:

1. Copy `public/index.php` to `public_html/index.php`
2. Copy `public/.htaccess` to `public_html/.htaccess`
3. Copy all files/folders from `public/` into `public_html/` (keep existing project files too)

Edit `public_html/index.php` and set:

```php
require __DIR__.'/vendor/autoload.php';

/** @var \Illuminate\Foundation\Application $app */
$app = require_once __DIR__.'/bootstrap/app.php';
```

(If you keep `../` paths, it will fail in root mode.)

## 4) Environment and permissions

- Set production `.env` (`APP_ENV=production`, `APP_DEBUG=false`, DB, mail, app URL)
- Generate key if needed: `php artisan key:generate --force`
- Cache for prod:

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

- Ensure writable: `storage/` and `bootstrap/cache/`

## 5) Notes

- `vendor/` is not committed. Run `composer install --no-dev --optimize-autoloader` on server, or upload `vendor/` manually if SSH/composer is unavailable.
- If Node is unavailable on Hostinger, this is fine because `public/build` is already pushed.