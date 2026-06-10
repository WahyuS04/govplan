<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Jabatan;
use App\Models\Pegawai;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class PegawaiController extends Controller
{
    public function index(): Response
    {
        $pegawai = Pegawai::with([
                'jabatan:id_jabatan,nama_jabatan,level_akses',
                'bidang:id_bidang,nama_bidang',
                'pimpinan:id_pegawai,nama',
            ])
            ->paginate(15)
            ->through(fn($p) => [
                'id'           => $p->id_pegawai,
                'nip'          => $p->nip,
                'nama'         => $p->nama,
                'email'        => $p->email,
                'tempat_lahir' => $p->tempat_lahir,
                'tanggal_lahir'=> $p->tanggal_lahir?->format('Y-m-d'),
                'alamat'       => $p->alamat,
                'id_bidang'    => $p->id_bidang,
                'id_jabatan'   => $p->id_jabatan,
                'id_pimpinan'  => $p->id_pimpinan,
                'status_aktif' => $p->status_aktif,
                'jabatan'      => $p->jabatan ? ['id' => $p->jabatan->id_jabatan, 'nama' => $p->jabatan->nama_jabatan, 'level_akses' => $p->jabatan->level_akses] : null,
                'bidang'       => $p->bidang   ? ['id' => $p->bidang->id_bidang,   'nama' => $p->bidang->nama_bidang]   : null,
                'atasan'       => $p->pimpinan  ? ['nama' => $p->pimpinan->nama]   : null,
            ]);

        $bidangList  = Bidang::all()->map(fn($b) => ['id' => $b->id_bidang, 'nama' => $b->nama_bidang]);
        $jabatanList = Jabatan::all()->map(fn($j) => ['id' => $j->id_jabatan, 'nama' => $j->nama_jabatan, 'level_akses' => $j->level_akses]);
        $pegawaiList = Pegawai::with('jabatan:id_jabatan,nama_jabatan,level_akses')->get()
            ->map(fn($p) => [
                'id'     => $p->id_pegawai,
                'nama'   => $p->nama,
                'jabatan'=> $p->jabatan ? ['level_akses' => $p->jabatan->level_akses, 'nama' => $p->jabatan->nama_jabatan] : null,
            ]);

        return Inertia::render('Admin/Pegawai', [
            'pegawai'     => $pegawai,
            'bidangList'  => $bidangList,
            'jabatanList' => $jabatanList,
            'pegawaiList' => $pegawaiList,
            'flash'       => ['success' => session('success')],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nip'           => ['nullable', 'string', 'max:50', 'unique:pegawai,nip'],
            'nama'          => ['required', 'string', 'max:150'],
            'email'         => ['required', 'email', 'max:100', 'unique:pegawai,email'],
            'password'      => ['required', 'string', 'min:6'],
            'tempat_lahir'  => ['nullable', 'string', 'max:150'],
            'tanggal_lahir' => ['nullable', 'date'],
            'alamat'        => ['nullable', 'string'],
            'id_bidang'     => ['nullable', 'exists:bidang,id_bidang'],
            'id_jabatan'    => ['required', 'exists:jabatan,id_jabatan'],
            'id_pimpinan'   => ['nullable', 'exists:pegawai,id_pegawai'],
        ]);

        $pegawai = Pegawai::create([
            'nip'           => $validated['nip'] ?? null,
            'nama'          => $validated['nama'],
            'email'         => $validated['email'],
            'password_hash' => Hash::make($validated['password']),
            'tempat_lahir'  => $validated['tempat_lahir'] ?? null,
            'tanggal_lahir' => $validated['tanggal_lahir'] ?? null,
            'alamat'        => $validated['alamat'] ?? null,
            'id_bidang'     => $validated['id_bidang'] ?? null,
            'id_jabatan'    => $validated['id_jabatan'],
            'id_pimpinan'   => $validated['id_pimpinan'] ?? null,
            'status_aktif'  => 1,
        ]);

        // Buat akun user untuk login
        User::create([
            'id_pegawai' => $pegawai->id_pegawai,
            'name'       => $validated['nama'],
            'email'      => $validated['email'],
            'password'   => Hash::make($validated['password']),
        ]);

        return back()->with('success', 'Pegawai berhasil didaftarkan.');
    }

    public function update(Request $request, $id)
    {
        $pegawai = Pegawai::where('id_pegawai', $id)->firstOrFail();

        $validated = $request->validate([
            'nip'           => ['nullable', 'string', 'max:50', 'unique:pegawai,nip,' . $id . ',id_pegawai'],
            'nama'          => ['required', 'string', 'max:150'],
            'email'         => ['required', 'email', 'max:100', 'unique:pegawai,email,' . $id . ',id_pegawai'],
            'password'      => ['nullable', 'string', 'min:6'],
            'tempat_lahir'  => ['nullable', 'string', 'max:150'],
            'tanggal_lahir' => ['nullable', 'date'],
            'alamat'        => ['nullable', 'string'],
            'id_bidang'     => ['nullable', 'exists:bidang,id_bidang'],
            'id_jabatan'    => ['required', 'exists:jabatan,id_jabatan'],
            'id_pimpinan'   => ['nullable', 'exists:pegawai,id_pegawai'],
        ]);

        $updateData = [
            'nip'           => $validated['nip'] ?? null,
            'nama'          => $validated['nama'],
            'email'         => $validated['email'],
            'tempat_lahir'  => $validated['tempat_lahir'] ?? null,
            'tanggal_lahir' => $validated['tanggal_lahir'] ?? null,
            'alamat'        => $validated['alamat'] ?? null,
            'id_bidang'     => $validated['id_bidang'] ?? null,
            'id_jabatan'    => $validated['id_jabatan'],
            'id_pimpinan'   => $validated['id_pimpinan'] ?? null,
        ];

        if (!empty($validated['password'])) {
            $updateData['password_hash'] = Hash::make($validated['password']);
        }

        $pegawai->update($updateData);

        // Sinkron tabel users jika ada
        $user = User::where('id_pegawai', $id)->first();
        if ($user) {
            $userUpdate = ['name' => $validated['nama'], 'email' => $validated['email']];
            if (!empty($validated['password'])) {
                $userUpdate['password'] = Hash::make($validated['password']);
            }
            $user->update($userUpdate);
        }

        return back()->with('success', 'Data pegawai berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $pegawai = Pegawai::where('id_pegawai', $id)->firstOrFail();
        User::where('id_pegawai', $id)->delete();
        $pegawai->delete();

        return back()->with('success', 'Pegawai berhasil dihapus.');
    }
}
