<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;

class RouteServiceProvider extends ServiceProvider
{
    // Default redirect setelah login (fallback)
    public const HOME = '/staf/dashboard';

    // Redirect per role
    public const ADMIN = '/admin/dashboard';
    public const KEPALA_BADAN = '/kepala-badan/dashboard';
    public const KEPALA_BIDANG = '/kepala-bidang/dashboard';
    public const STAF = '/staf/dashboard';

    public function boot(): void
    {
        $this->routes(function () {
            Route::middleware('api')
                ->prefix('api')
                ->group(base_path('routes/api.php'));

            Route::middleware('web')
                ->group(base_path('routes/web.php'));
        });
    }
}
