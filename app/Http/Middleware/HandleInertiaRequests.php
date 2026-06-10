<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        // Eager load relasi pegawai->jabatan dan pegawai->bidang
        if ($user) {
            $user->load(['pegawai.jabatan', 'pegawai.bidang']);
        }

        $authData = null;
        if ($user) {
            $pegawai = $user->pegawai;
            $authData = [
                'id'           => $user->id,
                'nama'         => $user->nama ?? $user->name,
                'name'         => $user->name,
                'email'        => $user->email,
                'level_akses'  => $pegawai?->jabatan?->level_akses ?? null,
                'jabatan'      => $pegawai?->jabatan ? [
                    'id'           => $pegawai->jabatan->id_jabatan,
                    'nama'         => $pegawai->jabatan->nama_jabatan,
                    'level_akses'  => $pegawai->jabatan->level_akses,
                ] : null,
                'bidang'       => $pegawai?->bidang ? [
                    'id'   => $pegawai->bidang->id_bidang,
                    'nama' => $pegawai->bidang->nama_bidang,
                ] : null,
            ];
        }

        return [
            ...parent::share($request),

            'auth' => [
                'user' => $authData,
            ],

            'flash' => [
                'success' => fn() => $request->session()->get('success'),
                'error'   => fn() => $request->session()->get('error'),
            ],
        ];
    }
}
