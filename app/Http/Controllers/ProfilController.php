<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class ProfilController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Profil', [
            'flash' => ['success' => session('success')],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $user    = Auth::user();
        $pegawai = $user->pegawai;

        $request->validate([
            'nama'          => ['required', 'string', 'max:150'],
            'nip'           => ['nullable', 'string', 'max:50'],
            'tempat_lahir'  => ['nullable', 'string', 'max:150'],
            'tanggal_lahir' => ['nullable', 'date'],
            'alamat'        => ['nullable', 'string'],
        ]);

        if ($pegawai) {
            $pegawai->update($request->only('nama', 'nip', 'tempat_lahir', 'tanggal_lahir', 'alamat'));
        }

        // Sinkron nama di tabel users
        $user->update(['name' => $request->nama]);

        return back()->with('success', 'Profil berhasil diperbarui.');
    }

    public function updatePassword(Request $request): RedirectResponse
    {
        $request->validate([
            'current_password' => ['required', 'current_password'],
            'password'         => ['required', Password::min(8), 'confirmed'],
        ], [
            'current_password.current_password' => 'Password saat ini tidak sesuai.',
            'password.min'                       => 'Password baru minimal 8 karakter.',
            'password.confirmed'                 => 'Konfirmasi password tidak cocok.',
        ]);

        Auth::user()->update([
            'password' => Hash::make($request->password),
        ]);

        return back()->with('success', 'Password berhasil diubah.');
    }
}
