<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'DataPalace') }}</title>
        <meta name="description" content="DataPalace helps tech-enabled companies scale globally with translation, localization, content creation, data annotation, and multilingual support.">
        <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">
        <meta name="theme-color" content="#0066ff">

        <meta property="og:type" content="website">
        <meta property="og:site_name" content="DataPalace">
        <meta property="og:title" content="DataPalace">
        <meta property="og:description" content="Translate. Localize. Scale. Language services for companies ready to grow beyond borders.">
        <meta property="og:image" content="/logos/logo-compact-blue.png">

        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="DataPalace">
        <meta name="twitter:description" content="Translate. Localize. Scale. Language services for companies ready to grow beyond borders.">
        <meta name="twitter:image" content="/logos/logo-compact-blue.png">

        <link rel="icon" type="image/png" href="/logos/logo-compact-blue.png">
        <link rel="shortcut icon" type="image/png" href="/logos/logo-compact-blue.png">
        <link rel="apple-touch-icon" href="/logos/logo-compact-blue.png">

        <script>
            (() => {
                const savedTheme = localStorage.getItem('theme');
                const initialTheme = savedTheme === 'light' ? 'light' : 'dark';

                document.documentElement.setAttribute('data-theme', initialTheme);

                if (!savedTheme) {
                    localStorage.setItem('theme', 'dark');
                }
            })();
        </script>

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
        <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="antialiased">
        @inertia
    </body>
</html>