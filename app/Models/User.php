<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * Tabel 'users' berisi: id, id_pegawai, name, email, password.
     * Data detail pegawai ada di tabel 'pegawai' via relasi pegawai().
     */
    protected $table = 'users';

    protected $fillable = [
        'name',
        'email',
        'password',
        'id_pegawai',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed',
    ];

    /*
    |--------------------------------------------------------------------------
    | Relasi ke tabel pegawai
    |--------------------------------------------------------------------------
    */

    public function pegawai()
    {
        return $this->belongsTo(Pegawai::class, 'id_pegawai');
    }

    /*
    |--------------------------------------------------------------------------
    | Accessor — ambil data dari relasi pegawai secara transparan
    |--------------------------------------------------------------------------
    */

    public function getNamaAttribute(): ?string
    {
        return $this->pegawai?->nama ?? $this->name;
    }

    public function getJabatanAttribute()
    {
        return $this->pegawai?->jabatan;
    }

    public function getBidangAttribute()
    {
        return $this->pegawai?->bidang;
    }

    public function getLevelAksesAttribute(): ?string
    {
        return $this->pegawai?->jabatan?->level_akses;
    }

    /*
    |--------------------------------------------------------------------------
    | Helper Role
    |--------------------------------------------------------------------------
    */

    public function hasRole(string ...$roles): bool
    {
        $level = strtolower($this->level_akses ?? '');
        // Normalise: "Kepala Badan" → "kepala badan" agar cocok dengan param
        return in_array($level, array_map('strtolower', $roles), true);
    }

    public function isAdmin(): bool
    {
        return strtolower($this->level_akses ?? '') === 'admin';
    }

    public function isKepalaBadan(): bool
    {
        return strtolower($this->level_akses ?? '') === 'kepala badan';
    }

    public function isKepalaBidang(): bool
    {
        return strtolower($this->level_akses ?? '') === 'kepala bidang';
    }

    public function isStaf(): bool
    {
        return strtolower($this->level_akses ?? '') === 'staf';
    }
}
