<?php

namespace App\Http\Controllers\KepalaBidang;

use App\Http\Controllers\Controller;
use App\Models\Kegiatan;
use App\Models\Pegawai;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class KegiatanController extends Controller
{
    private function pegawaiBidang()
    {
        $user = Auth::user();
        $user->load('pegawai');
        return Pegawai::where('id_bidang', $user->pegawai?->id_bidang)->pluck('id_pegawai');
    }

    public function index()
    {
        $ids = $this->pegawaiBidang();
        $kegiatan = Kegiatan::with('pegawai:id_pegawai,nama')
            ->whereIn('id_pegawai', $ids)
            ->orderByDesc('id_kegiatan')
            ->paginate(15)
            ->through(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'deskripsi'     => $k->deskripsi,
                'tanggal_mulai' => $k->tanggal_mulai?->format('Y-m-d'),
                'tenggat_waktu' => $k->tenggat_waktu?->format('Y-m-d'),
                'status'        => $k->status,
                'pegawai'       => $k->pegawai ? ['id' => $k->pegawai->id_pegawai, 'nama' => $k->pegawai->nama] : null,
            ]);

        $pegawaiList = Pegawai::whereIn('id_pegawai', $ids)->get()
            ->map(fn($p) => ['id' => $p->id_pegawai, 'nama' => $p->nama]);

        return Inertia::render('KepalaBidang/Kegiatan', compact('kegiatan', 'pegawaiList'));
    }

    public function store(Request $request)
    {
        $ids = $this->pegawaiBidang();
        $validated = $request->validate([
            'judul'         => ['required', 'string', 'max:200'],
            'deskripsi'     => ['nullable', 'string'],
            'id_pegawai'    => ['required', 'in:' . $ids->implode(',')],
            'tanggal_mulai' => ['required', 'date'],
            'tenggat_waktu' => ['required', 'date', 'after_or_equal:tanggal_mulai'],
        ], [
            'tenggat_waktu.after_or_equal' => 'Tenggat waktu harus setelah atau sama dengan tanggal mulai.',
        ]);

        $user = Auth::user();
        Kegiatan::create([
            ...$validated,
            'status'     => 'Belum Dimulai',
            'dibuat_oleh'=> $user->pegawai?->id_pegawai,
        ]);

        return back()->with('success', 'Kegiatan berhasil dibuat.');
    }

    public function update(Request $request, $id)
    {
        $ids     = $this->pegawaiBidang();
        $kegiatan = Kegiatan::whereIn('id_pegawai', $ids)->where('id_kegiatan', $id)->firstOrFail();

        $validated = $request->validate([
            'judul'         => ['required', 'string', 'max:200'],
            'deskripsi'     => ['nullable', 'string'],
            'id_pegawai'    => ['required', 'in:' . $ids->implode(',')],
            'tanggal_mulai' => ['required', 'date'],
            'tenggat_waktu' => ['required', 'date', 'after_or_equal:tanggal_mulai'],
            'status'        => ['required', 'in:Belum Dimulai,Sedang Berjalan,Selesai,Tertunda'],
        ]);

        $kegiatan->update($validated);
        return back()->with('success', 'Kegiatan berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $ids = $this->pegawaiBidang();
        $kegiatan = Kegiatan::whereIn('id_pegawai', $ids)->where('id_kegiatan', $id)->firstOrFail();
        $kegiatan->delete();
        return back()->with('success', 'Kegiatan berhasil dihapus.');
    }

    public function show($id)
    {
        $ids      = $this->pegawaiBidang();
        $kegiatan = Kegiatan::with(['pegawai:id_pegawai,nama', 'progres'])
            ->whereIn('id_pegawai', $ids)->where('id_kegiatan', $id)->firstOrFail();

        return Inertia::render('KepalaBidang/KegiatanDetail', [
            'kegiatan' => [
                'id'            => $kegiatan->id_kegiatan,
                'judul'         => $kegiatan->judul_kegiatan,
                'deskripsi'     => $kegiatan->deskripsi,
                'tanggal_mulai' => $kegiatan->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $kegiatan->tenggat_waktu?->format('d/m/Y'),
                'status'        => $kegiatan->status,
                'pegawai'       => $kegiatan->pegawai ? ['nama' => $kegiatan->pegawai->nama] : null,
                'progres'       => $kegiatan->progres->map(fn($p) => [
                    'id'             => $p->id_progres,
                    'catatan_laporan'=> $p->catatan_laporan,
                    'persentase'     => $p->persentase,
                    'tanggal_lapor'  => $p->tanggal_lapor?->format('d/m/Y H:i'),
                    'lampiran_file'  => $p->lampiran_file,
                ])->toArray(),
            ],
        ]);
    }
}
