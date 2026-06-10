<?php

namespace App\Http\Controllers\KepalaBidang;

use App\Http\Controllers\Controller;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user    = Auth::user();
        $user->load('pegawai.bidang');
        $pegawai = $user->pegawai;
        $idBidang = $pegawai?->id_bidang;

        // Pegawai di bidang ini
        $pegawaiBidang = Pegawai::where('id_bidang', $idBidang)->pluck('id_pegawai');

        $stats = [
            'totalPegawai'    => $pegawaiBidang->count(),
            'kegiatanBerjalan'=> Kegiatan::whereIn('id_pegawai', $pegawaiBidang)->where('status', 'Sedang Berjalan')->count(),
            'kegiatanSelesai' => Kegiatan::whereIn('id_pegawai', $pegawaiBidang)->where('status', 'Selesai')->count(),
            'kegiatanTertunda'=> Kegiatan::whereIn('id_pegawai', $pegawaiBidang)->where('status', 'Tertunda')->count(),
        ];

        $kegiatanTerbaru = Kegiatan::with('pegawai:id_pegawai,nama')
            ->whereIn('id_pegawai', $pegawaiBidang)
            ->orderByDesc('id_kegiatan')
            ->take(8)
            ->get()
            ->map(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'pegawai'       => $k->pegawai ? ['nama' => $k->pegawai->nama] : null,
                'tanggal_mulai' => $k->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $k->tenggat_waktu?->format('d/m/Y'),
                'status'        => $k->status,
            ]);

        $pegawaiList = Pegawai::with(['jabatan:id_jabatan,nama_jabatan'])
            ->where('id_bidang', $idBidang)
            ->get()
            ->map(fn($p) => [
                'id'     => $p->id_pegawai,
                'nama'   => $p->nama,
                'jabatan'=> $p->jabatan ? ['nama' => $p->jabatan->nama_jabatan] : null,
                'totalKegiatan'   => Kegiatan::where('id_pegawai', $p->id_pegawai)->count(),
                'kegiatanSelesai' => Kegiatan::where('id_pegawai', $p->id_pegawai)->where('status', 'Selesai')->count(),
            ]);

        return Inertia::render('KepalaBidang/Dashboard', compact('stats', 'kegiatanTerbaru', 'pegawaiList'));
    }
}
