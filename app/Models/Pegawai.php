<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pegawai extends Model
{
    protected $table = 'pegawai';
    protected $primaryKey = 'id_pegawai';

    protected $fillable = [
        'nip', 'nama', 'tempat_lahir', 'tanggal_lahir', 'alamat',
        'foto', 'email', 'password_hash',
        'id_bidang', 'id_jabatan', 'id_pimpinan', 'status_aktif',
    ];

    protected $casts = [
        'tanggal_lahir' => 'date',
        'status_aktif'  => 'boolean',
    ];

    // Tidak ada timestamps di tabel pegawai
    public $timestamps = false;

    /*
    |--------------------------------------------------------------------------
    | Relasi
    |--------------------------------------------------------------------------
    */

    public function jabatan()
    {
        return $this->belongsTo(Jabatan::class, 'id_jabatan');
    }

    public function bidang()
    {
        return $this->belongsTo(Bidang::class, 'id_bidang');
    }

    public function pimpinan()
    {
        return $this->belongsTo(Pegawai::class, 'id_pimpinan', 'id_pegawai');
    }

    public function bawahan()
    {
        return $this->hasMany(Pegawai::class, 'id_pimpinan', 'id_pegawai');
    }

    public function user()
    {
        return $this->hasOne(User::class, 'id_pegawai', 'id_pegawai');
    }

    public function kegiatan()
    {
        return $this->hasMany(Kegiatan::class, 'id_pegawai', 'id_pegawai');
    }
}
