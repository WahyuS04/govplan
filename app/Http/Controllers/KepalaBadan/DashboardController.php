<?php

namespace App\Http\Controllers\KepalaBadan;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'totalPegawai'    => Pegawai::count(),
            'totalBidang'     => Bidang::count(),
            'kegiatanBerjalan'=> Kegiatan::where('status', 'Sedang Berjalan')->count(),
            'kegiatanSelesai' => Kegiatan::where('status', 'Selesai')->count(),
            'kegiatanTertunda'=> Kegiatan::where('status', 'Tertunda')->count(),
            'kegiatanBelum'   => Kegiatan::where('status', 'Belum Dimulai')->count(),
        ];

        // Rekap per bidang
        $rekapBidang = Bidang::withCount(['pegawai as jumlah_pegawai'])->get()
            ->map(fn($b) => [
                'id'              => $b->id_bidang,
                'nama'            => $b->nama_bidang,
                'jumlah_pegawai'  => $b->jumlah_pegawai,
                'kegiatanBerjalan'=> Kegiatan::whereHas('pegawai', fn($q) => $q->where('id_bidang', $b->id_bidang))
                                        ->where('status', 'Sedang Berjalan')->count(),
                'kegiatanSelesai' => Kegiatan::whereHas('pegawai', fn($q) => $q->where('id_bidang', $b->id_bidang))
                                        ->where('status', 'Selesai')->count(),
            ]);

        $kegiatanTerbaru = Kegiatan::with(['pegawai:id_pegawai,nama,id_bidang', 'pegawai.bidang:id_bidang,nama_bidang'])
            ->orderByDesc('id_kegiatan')->take(8)->get()
            ->map(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'tenggat_waktu' => $k->tenggat_waktu?->format('d/m/Y'),
                'status'        => $k->status,
                'pegawai'       => $k->pegawai ? ['nama' => $k->pegawai->nama] : null,
                'bidang'        => $k->pegawai?->bidang ? ['nama' => $k->pegawai->bidang->nama_bidang] : null,
            ]);

        return Inertia::render('KepalaBadan/Dashboard', compact('stats', 'rekapBidang', 'kegiatanTerbaru'));
    }
}
