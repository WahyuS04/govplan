<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Jabatan;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $totalPegawai    = Pegawai::count();
        $totalbidang     = Bidang::count();
        $kegiatanAktif   = Kegiatan::where('status', 'Sedang Berjalan')->count();
        $kegiatanSelesai = Kegiatan::where('status', 'Selesai')->count();
        $jabatanTerdaftar = Jabatan::count();

        // Distribusi bidang
        $distribusibidang = Bidang::withCount(['pegawai as jumlah_pegawai'])->get()
            ->map(fn($b) => [
                'id'             => $b->id_bidang,
                'nama'           => $b->nama_bidang,
                'jumlah_pegawai' => $b->jumlah_pegawai,
            ]);

        // Kegiatan terbaru
        $kegiatanTerbaru = Kegiatan::with(['pegawai:id_pegawai,nama'])
            ->latest('id_kegiatan')
            ->take(5)
            ->get()
            ->map(fn($k) => [
                'id'           => $k->id_kegiatan,
                'judul'        => $k->judul_kegiatan,
                'pegawai'      => $k->pegawai ? ['nama' => $k->pegawai->nama] : null,
                'tenggat_waktu'=> $k->tenggat_waktu?->format('d/m/Y'),
                'status'       => $k->status,
            ]);

        // Pegawai terbaru (berdasarkan id terbesar)
        $pegawaiTerbaru = Pegawai::with(['jabatan:id_jabatan,nama_jabatan,level_akses', 'bidang:id_bidang,nama_bidang'])
            ->latest('id_pegawai')
            ->take(5)
            ->get()
            ->map(fn($p) => [
                'id'     => $p->id_pegawai,
                'nama'   => $p->nama,
                'jabatan'=> $p->jabatan ? ['nama' => $p->jabatan->nama_jabatan, 'level_akses' => $p->jabatan->level_akses] : null,
                'bidang' => $p->bidang  ? ['nama' => $p->bidang->nama_bidang]  : null,
            ]);

        return Inertia::render('Admin/Dashboard', [
            'stats'            => compact('totalPegawai', 'totalbidang', 'kegiatanAktif', 'kegiatanSelesai', 'jabatanTerdaftar'),
            'distribusibidang' => $distribusibidang,
            'kegiatanTerbaru'  => $kegiatanTerbaru,
            'aktivitasSistem'  => [],
            'pegawaiTerbaru'   => $pegawaiTerbaru,
        ]);
    }
}
