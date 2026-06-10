<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <meta name="csrf-token" content="{{ csrf_token() }}" />

    @routes

    <title inertia>{{ config('app.name', 'GovPlan') }}</title>

    {{-- Favicon --}}
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />

    {{-- Vite --}}
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])

    {{-- Inertia Head --}}
    @inertiaHead
</head>

<body class="antialiased bg-gray-50">
    @inertia
</body>
</html>