<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Providers\RouteServiceProvider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'status' => session('status'),
        ]);
    }

    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();
        $request->session()->regenerate();

        // Load relasi pegawai->jabatan agar level_akses tersedia
        $user = Auth::user();
        $user->load('pegawai.jabatan');

        $level = strtolower($user->level_akses ?? '');

        if ($level === 'admin') {
            return redirect()->intended(RouteServiceProvider::ADMIN);
        }

        if ($level === 'kepala badan') {
            return redirect()->intended(RouteServiceProvider::KEPALA_BADAN);
        }

        if ($level === 'kepala bidang') {
            return redirect()->intended(RouteServiceProvider::KEPALA_BIDANG);
        }

        return redirect()->intended(RouteServiceProvider::STAF);
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    }
}
