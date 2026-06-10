<?php

namespace App\Http\Controllers\KepalaBidang;

use App\Http\Controllers\Controller;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PegawaiController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $user->load('pegawai.bidang');
        $idBidang = $user->pegawai?->id_bidang;

        $pegawai = Pegawai::with(['jabatan:id_jabatan,nama_jabatan'])
            ->where('id_bidang', $idBidang)
            ->get()
            ->map(fn($p) => [
                'id'              => $p->id_pegawai,
                'nama'            => $p->nama,
                'nip'             => $p->nip,
                'email'           => $p->email,
                'jabatan'         => $p->jabatan ? ['nama' => $p->jabatan->nama_jabatan] : null,
                'totalKegiatan'   => Kegiatan::where('id_pegawai', $p->id_pegawai)->count(),
                'kegiatanBerjalan'=> Kegiatan::where('id_pegawai', $p->id_pegawai)->where('status', 'Sedang Berjalan')->count(),
                'kegiatanSelesai' => Kegiatan::where('id_pegawai', $p->id_pegawai)->where('status', 'Selesai')->count(),
            ]);

        return Inertia::render('KepalaBidang/Pegawai', ['pegawai' => $pegawai]);
    }
}
