<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Peta alias route ke nilai level_akses di database.
     * Kolom level_akses di tabel jabatan: Admin, Kepala Badan, Kepala Bidang, Staf
     */
    private array $roleMap = [
        'admin'        => 'Admin',
        'kepala_badan' => 'Kepala Badan',
        'kepala_bidang'=> 'Kepala Bidang',
        'staf'         => 'Staf',
    ];

    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        if (! Auth::check()) {
            return redirect()->route('login');
        }

        $user       = Auth::user();
        $levelAkses = $user->level_akses; // contoh: "Admin", "Kepala Bidang"

        // Konversi roles param (alias lowercase) ke nilai DB
        $allowedDbValues = array_map(
            fn($r) => $this->roleMap[$r] ?? $r,
            $roles
        );

        if (! in_array($levelAkses, $allowedDbValues, true)) {
            abort(403, 'Anda tidak memiliki izin untuk mengakses halaman ini.');
        }

        return $next($request);
    }
}
