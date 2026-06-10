<?php

namespace App\Http\Controllers\KepalaBadan;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Inertia\Inertia;

class LaporanController extends Controller
{
    public function index()
    {
        $statusList = ['Belum Dimulai', 'Sedang Berjalan', 'Selesai', 'Tertunda'];

        $rekapStatus = collect($statusList)->map(fn($s) => [
            'status' => $s,
            'jumlah' => Kegiatan::where('status', $s)->count(),
        ]);

        $rekapBidang = Bidang::all()->map(fn($b) => [
            'nama'  => $b->nama_bidang,
            'total' => Kegiatan::whereHas('pegawai', fn($q) => $q->where('id_bidang', $b->id_bidang))->count(),
            'selesai'  => Kegiatan::whereHas('pegawai', fn($q) => $q->where('id_bidang', $b->id_bidang))->where('status', 'Selesai')->count(),
            'berjalan' => Kegiatan::whereHas('pegawai', fn($q) => $q->where('id_bidang', $b->id_bidang))->where('status', 'Sedang Berjalan')->count(),
            'tertunda' => Kegiatan::whereHas('pegawai', fn($q) => $q->where('id_bidang', $b->id_bidang))->where('status', 'Tertunda')->count(),
        ]);

        $kegiatanTertunda = Kegiatan::with(['pegawai:id_pegawai,nama,id_bidang', 'pegawai.bidang:id_bidang,nama_bidang'])
            ->where('status', 'Tertunda')->orderByDesc('tenggat_waktu')->get()
            ->map(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'tenggat_waktu' => $k->tenggat_waktu?->format('d/m/Y'),
                'pegawai'       => $k->pegawai ? ['nama' => $k->pegawai->nama] : null,
                'bidang'        => $k->pegawai?->bidang ? ['nama' => $k->pegawai->bidang->nama_bidang] : null,
            ]);

        return Inertia::render('KepalaBadan/Laporan', compact('rekapStatus', 'rekapBidang', 'kegiatanTertunda'));
    }
}
