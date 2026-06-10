<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BidangController extends Controller
{
    public function index(): Response
    {
        $bidang = Bidang::withCount(['pegawai as pegawai_count'])
            ->paginate(15)
            ->through(fn($b) => [
                'id_bidang'            => $b->id_bidang,
                'nama_bidang'          => $b->nama_bidang,
                'pegawai_count' => $b->pegawai_count,
            ]);

        return Inertia::render('Admin/Bidang', [
            'bidang' => $bidang,
            'flash'  => ['success' => session('success')],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_bidang' => ['required', 'string', 'max:100'],
        ]);

        Bidang::create(['nama_bidang' => $validated['nama_bidang']]);

        return back()->with('success', 'Bidang berhasil ditambahkan.');
    }

    public function update(Request $request, $id)
    {
        $bidang = Bidang::where('id_bidang', $id)->firstOrFail();

        $validated = $request->validate([
            'nama_bidang' => ['required', 'string', 'max:100'],
        ]);

        $bidang->update(['nama_bidang' => $validated['nama_bidang']]);

        return back()->with('success', 'Bidang berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $bidang = Bidang::where('id_bidang', $id)->firstOrFail();

        if ($bidang->pegawai()->exists()) {
            return back()->withErrors(['delete' => 'Bidang masih memiliki pegawai.']);
        }

        $bidang->delete();

        return back()->with('success', 'Bidang berhasil dihapus.');
    }
}
