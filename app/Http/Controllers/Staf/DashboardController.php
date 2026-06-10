<?php

namespace App\Http\Controllers\Staf;

use App\Http\Controllers\Controller;
use App\Models\Kegiatan;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user    = Auth::user();
        $user->load('pegawai');
        $idPegawai = $user->pegawai?->id_pegawai;

        $stats = [
            'totalTugas'    => Kegiatan::where('id_pegawai', $idPegawai)->count(),
            'sedangBerjalan'=> Kegiatan::where('id_pegawai', $idPegawai)->where('status', 'Sedang Berjalan')->count(),
            'selesai'       => Kegiatan::where('id_pegawai', $idPegawai)->where('status', 'Selesai')->count(),
            'tertunda'      => Kegiatan::where('id_pegawai', $idPegawai)->where('status', 'Tertunda')->count(),
        ];

        $tugasTerbaru = Kegiatan::where('id_pegawai', $idPegawai)
            ->orderByDesc('id_kegiatan')->take(6)->get()
            ->map(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'tanggal_mulai' => $k->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $k->tenggat_waktu?->format('d/m/Y'),
                'status'        => $k->status,
                'sisa_hari'     => now()->diffInDays($k->tenggat_waktu, false),
            ]);

        return Inertia::render('Staf/Dashboard', compact('stats', 'tugasTerbaru'));
    }
}
