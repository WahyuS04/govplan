<?php

namespace App\Http\Controllers\Staf;

use App\Http\Controllers\Controller;
use App\Models\Kegiatan;
use App\Models\ProgresKegiatan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class KegiatanController extends Controller
{
    private function idPegawai(): ?int
    {
        $user = Auth::user();
        $user->load('pegawai');
        return $user->pegawai?->id_pegawai;
    }

    public function index()
    {
        $id = $this->idPegawai();

        $kegiatan = Kegiatan::where('id_pegawai', $id)
            ->orderByDesc('id_kegiatan')
            ->paginate(15)
            ->through(fn($k) => [
                'id'            => $k->id_kegiatan,
                'judul'         => $k->judul_kegiatan,
                'deskripsi'     => $k->deskripsi,
                'tanggal_mulai' => $k->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $k->tenggat_waktu?->format('Y-m-d'),
                'status'        => $k->status,
                'sisa_hari'     => now()->diffInDays($k->tenggat_waktu, false),
                'progres_terakhir' => $k->progres()->orderByDesc('id_progres')->first()?->persentase ?? 0,
            ]);

        return Inertia::render('Staf/Kegiatan', compact('kegiatan'));
    }

    public function show($id)
    {
        $kegiatan = Kegiatan::with(['progres' => fn($q) => $q->orderByDesc('id_progres')])
            ->where('id_pegawai', $this->idPegawai())
            ->where('id_kegiatan', $id)
            ->firstOrFail();

        $progresAkhir = $kegiatan->progres->first()?->persentase ?? 0;

        return Inertia::render('Staf/KegiatanDetail', [
            'kegiatan' => [
                'id'            => $kegiatan->id_kegiatan,
                'judul'         => $kegiatan->judul_kegiatan,
                'deskripsi'     => $kegiatan->deskripsi,
                'tanggal_mulai' => $kegiatan->tanggal_mulai?->format('d/m/Y'),
                'tenggat_waktu' => $kegiatan->tenggat_waktu?->format('d/m/Y'),
                'status'        => $kegiatan->status,
                'sisa_hari'     => now()->diffInDays($kegiatan->tenggat_waktu, false),
                'progres_terakhir' => $progresAkhir,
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

    public function laporProgres(Request $request, $id)
    {
        $kegiatan = Kegiatan::where('id_pegawai', $this->idPegawai())
            ->where('id_kegiatan', $id)->firstOrFail();

        $validated = $request->validate([
            'catatan_laporan' => ['required', 'string', 'min:10'],
            'persentase'      => ['required', 'integer', 'min:0', 'max:100'],
            'lampiran_file'   => ['nullable', 'file', 'max:5120', 'mimes:pdf,doc,docx,jpg,jpeg,png'],
        ], [
            'catatan_laporan.min' => 'Catatan minimal 10 karakter.',
            'lampiran_file.max'   => 'Ukuran file maksimal 5MB.',
        ]);

        $lampiranPath = null;
        if ($request->hasFile('lampiran_file')) {
            $lampiranPath = $request->file('lampiran_file')->store('progres', 'public');
        }

        ProgresKegiatan::create([
            'id_kegiatan'    => $kegiatan->id_kegiatan,
            'catatan_laporan'=> $validated['catatan_laporan'],
            'persentase'     => $validated['persentase'],
            'lampiran_file'  => $lampiranPath,
            'tanggal_lapor'  => now(),
        ]);

        // Update status kegiatan otomatis
        $status = $kegiatan->status;
        if ($validated['persentase'] >= 100) {
            $status = 'Selesai';
        } elseif ($validated['persentase'] > 0 && $kegiatan->status === 'Belum Dimulai') {
            $status = 'Sedang Berjalan';
        }
        $kegiatan->update(['status' => $status]);

        return back()->with('success', 'Laporan progres berhasil disimpan.');
    }
}
