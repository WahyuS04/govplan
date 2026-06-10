<?php

namespace App\Http\Controllers\KepalaBadan;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Inertia\Inertia;

class PegawaiController extends Controller
{
    public function index()
    {
        $pegawai = Pegawai::with(['jabatan:id_jabatan,nama_jabatan,level_akses', 'bidang:id_bidang,nama_bidang'])
            ->paginate(20)
            ->through(fn($p) => [
                'id'              => $p->id_pegawai,
                'nama'            => $p->nama,
                'nip'             => $p->nip,
                'email'           => $p->email,
                'jabatan'         => $p->jabatan ? ['nama' => $p->jabatan->nama_jabatan, 'level_akses' => $p->jabatan->level_akses] : null,
                'bidang'          => $p->bidang   ? ['nama' => $p->bidang->nama_bidang]   : null,
                'totalKegiatan'   => Kegiatan::where('id_pegawai', $p->id_pegawai)->count(),
                'kegiatanSelesai' => Kegiatan::where('id_pegawai', $p->id_pegawai)->where('status', 'Selesai')->count(),
            ]);

        $bidangList = Bidang::all()->map(fn($b) => ['id' => $b->id_bidang, 'nama' => $b->nama_bidang]);

        return Inertia::render('KepalaBadan/Pegawai', compact('pegawai', 'bidangList'));
    }
}
