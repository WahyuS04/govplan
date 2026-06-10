<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Admin\DashboardController    as AdminDashboard;
use App\Http\Controllers\Admin\BidangController;
use App\Http\Controllers\Admin\JabatanController;
use App\Http\Controllers\Admin\PegawaiController      as AdminPegawai;
use App\Http\Controllers\KepalaBidang\DashboardController as KBDashboard;
use App\Http\Controllers\KepalaBidang\KegiatanController  as KBKegiatan;
use App\Http\Controllers\KepalaBidang\PegawaiController   as KBPegawai;
use App\Http\Controllers\KepalaBadan\DashboardController  as KBadanDashboard;
use App\Http\Controllers\KepalaBadan\KegiatanController   as KBadanKegiatan;
use App\Http\Controllers\KepalaBadan\LaporanController    as KBadanLaporan;
use App\Http\Controllers\KepalaBadan\PegawaiController    as KBadanPegawai;
use App\Http\Controllers\Staf\DashboardController     as StafDashboard;
use App\Http\Controllers\Staf\KegiatanController      as StafKegiatan;
use App\Http\Controllers\ProfilController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route('login'));

// ── Auth ──────────────────────────────────────────────────────────────────────
Route::middleware('guest')->group(function () {
    Route::get('/login',  [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->name('login.post');
});

Route::middleware('auth')->group(function () {

    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::get('/profil',          [ProfilController::class, 'show'])->name('profil');
    Route::put('/profil',          [ProfilController::class, 'update'])->name('profil.update');
    Route::put('/profil/password', [ProfilController::class, 'updatePassword'])->name('profil.password');

    // ── Admin ─────────────────────────────────────────────────────────────────
    Route::middleware('role:admin')->prefix('admin')->name('admin.')->group(function () {

        Route::get('/dashboard',  [AdminDashboard::class, 'index'])->name('dashboard');

        // Bidang (pakai nama 'bidang' di URL tapi label 'bidang' di nama route)
        Route::get('/bidang',          [BidangController::class, 'index'])->name('bidang.index');
        Route::post('/bidang',         [BidangController::class, 'store'])->name('bidang.store');
        Route::put('/bidang/{id}',     [BidangController::class, 'update'])->name('bidang.update');
        Route::delete('/bidang/{id}',  [BidangController::class, 'destroy'])->name('bidang.destroy');

        // Jabatan
        Route::get('/jabatan',             [JabatanController::class, 'index'])->name('jabatan.index');
        Route::post('/jabatan',            [JabatanController::class, 'store'])->name('jabatan.store');
        Route::put('/jabatan/{id}',        [JabatanController::class, 'update'])->name('jabatan.update');
        Route::delete('/jabatan/{id}',     [JabatanController::class, 'destroy'])->name('jabatan.destroy');

        // Pegawai
        Route::get('/pegawai',             [AdminPegawai::class, 'index'])->name('pegawai.index');
        Route::post('/pegawai',            [AdminPegawai::class, 'store'])->name('pegawai.store');
        Route::put('/pegawai/{id}',        [AdminPegawai::class, 'update'])->name('pegawai.update');
        Route::delete('/pegawai/{id}',     [AdminPegawai::class, 'destroy'])->name('pegawai.destroy');
    });

    // ── Kepala Bidang ─────────────────────────────────────────────────────────
    Route::middleware('role:kepala_bidang')->prefix('kepala-bidang')->name('kepala-bidang.')->group(function () {
        Route::get('/dashboard',        [KBDashboard::class, 'index'])->name('dashboard');
        Route::get('/pegawai',          [KBPegawai::class,   'index'])->name('pegawai.index');
        Route::get('/kegiatan',         [KBKegiatan::class,  'index'])->name('kegiatan.index');
        Route::post('/kegiatan',        [KBKegiatan::class,  'store'])->name('kegiatan.store');
        Route::get('/kegiatan/{id}',    [KBKegiatan::class,  'show'])->name('kegiatan.show');
        Route::put('/kegiatan/{id}',    [KBKegiatan::class,  'update'])->name('kegiatan.update');
        Route::delete('/kegiatan/{id}', [KBKegiatan::class,  'destroy'])->name('kegiatan.destroy');
    });

    // ── Kepala Badan ──────────────────────────────────────────────────────────
    Route::middleware('role:kepala_badan')->prefix('kepala-badan')->name('kepala-badan.')->group(function () {
        Route::get('/dashboard',        [KBadanDashboard::class, 'index'])->name('dashboard');
        Route::get('/laporan',          [KBadanLaporan::class,   'index'])->name('laporan.index');
        Route::get('/pegawai',          [KBadanPegawai::class,   'index'])->name('pegawai.index');
        Route::get('/kegiatan',         [KBadanKegiatan::class,  'index'])->name('kegiatan.index');
        Route::get('/kegiatan/{id}',    [KBadanKegiatan::class,  'show'])->name('kegiatan.show');
    });

    // ── Staf ──────────────────────────────────────────────────────────────────
    Route::middleware('role:staf')->prefix('staf')->name('staf.')->group(function () {
        Route::get('/dashboard',                  [StafDashboard::class, 'index'])->name('dashboard');
        Route::get('/kegiatan',                   [StafKegiatan::class,  'index'])->name('kegiatan.index');
        Route::get('/kegiatan/{id}',              [StafKegiatan::class,  'show'])->name('kegiatan.show');
        Route::post('/kegiatan/{id}/progres',     [StafKegiatan::class,  'laporProgres'])->name('kegiatan.progres');
    });
});
