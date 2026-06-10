<?php

namespace App\Http\Controllers\KepalaBadan;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Inertia\Inertia;

class KegiatanController extends Controller
{
    public function index()
    {
        $kegiatan = Kegiatan::with(['pegawai:id_pegawai,nama,id_bidang', 'pegawai.bidang:id_bidang,nama_bidang'])
            ->orderByDesc('id_kegiatan')
            ->paginate(20)
            ->through(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'deskripsi'     => $k->deskripsi,
                'tanggal_mulai' => $k->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $k->tenggat_waktu?->format('d/m/Y'),
                'status'        => $k->status,
                'pegawai'       => $k->pegawai ? ['nama' => $k->pegawai->nama] : null,
                'bidang'        => $k->pegawai?->bidang ? ['nama' => $k->pegawai->bidang->nama_bidang] : null,
            ]);

        $bidangList = Bidang::all()->map(fn($b) => ['id' => $b->id_bidang, 'nama' => $b->nama_bidang]);

        return Inertia::render('KepalaBadan/Kegiatan', compact('kegiatan', 'bidangList'));
    }

    public function show($id)
    {
        $kegiatan = Kegiatan::with(['pegawai:id_pegawai,nama,id_bidang', 'pegawai.bidang', 'progres'])
            ->where('id_kegiatan', $id)->firstOrFail();

        return Inertia::render('KepalaBadan/KegiatanDetail', [
            'kegiatan' => [
                'id'            => $kegiatan->id_kegiatan,
                'judul'         => $kegiatan->judul_kegiatan,
                'deskripsi'     => $kegiatan->deskripsi,
                'tanggal_mulai' => $kegiatan->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $kegiatan->tenggat_waktu?->format('d/m/Y'),
                'status'        => $kegiatan->status,
                'pegawai'       => $kegiatan->pegawai ? ['nama' => $kegiatan->pegawai->nama] : null,
                'bidang'        => $kegiatan->pegawai?->bidang ? ['nama' => $kegiatan->pegawai->bidang->nama_bidang] : null,
                'progres'       => $kegiatan->progres->map(fn($p) => [
                    'id'             => $p->id_progres,
                    'catatan_laporan'=> $p->catatan_laporan,
                    'persentase'     => $p->persentase,
                    'tanggal_lapor'  => $p->tanggal_lapor?->format('d/m/Y H:i'),
                ])->toArray(),
            ],
        ]);
    }
}
