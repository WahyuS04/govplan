<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Jabatan;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class JabatanController extends Controller
{
    public function index(): Response
    {
        $jabatan = Jabatan::withCount(['pegawai as pegawai_count'])
            ->paginate(15)
            ->through(fn($j) => [
                'id_jabatan'            => $j->id_jabatan,
                'nama_jabatan'          => $j->nama_jabatan,
                'level_akses'   => $j->level_akses,
                'pegawai_count' => $j->pegawai_count,
            ]);

        return Inertia::render('Admin/Jabatan', [
            'jabatan' => $jabatan,
            'flash'   => ['success' => session('success')],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_jabatan'        => ['required', 'string', 'max:100'],
            'level_akses' => ['required', 'in:Admin,Kepala Badan,Kepala Bidang,Staf'],
        ]);

        Jabatan::create([
            'nama_jabatan' => $validated['nama_jabatan'],
            'level_akses'  => $validated['level_akses'],
        ]);

        return back()->with('success', 'Jabatan berhasil ditambahkan.');
    }

    public function update(Request $request, $id)
    {
        $jabatan = Jabatan::where('id_jabatan', $id)->firstOrFail();

        $validated = $request->validate([
            'nama_jabatan'        => ['required', 'string', 'max:100'],
            'level_akses' => ['required', 'in:Admin,Kepala Badan,Kepala Bidang,Staf'],
        ]);

        $jabatan->update([
            'nama_jabatan' => $validated['nama_jabatan'],
            'level_akses'  => $validated['level_akses'],
        ]);

        return back()->with('success', 'Jabatan berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $jabatan = Jabatan::where('id_jabatan', $id)->firstOrFail();

        if ($jabatan->pegawai()->exists()) {
            return back()->withErrors(['delete' => 'Jabatan masih digunakan oleh pegawai.']);
        }

        $jabatan->delete();

        return back()->with('success', 'Jabatan berhasil dihapus.');
    }
}
