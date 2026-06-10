<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kegiatan extends Model
{
    protected $table = 'kegiatan';
    protected $primaryKey = 'id_kegiatan';

    protected $fillable = [
        'id_pegawai', 'judul_kegiatan', 'deskripsi',
        'tanggal_mulai', 'tenggat_waktu', 'status', 'dibuat_oleh',
    ];

    protected $casts = [
        'tanggal_mulai' => 'date',
        'tenggat_waktu' => 'date',
    ];

    public $timestamps = false;

    public function pegawai()
    {
        return $this->belongsTo(Pegawai::class, 'id_pegawai', 'id_pegawai');
    }

    public function pembuatKegiatan()
    {
        return $this->belongsTo(Pegawai::class, 'dibuat_oleh', 'id_pegawai');
    }

    public function progres()
    {
        return $this->hasMany(ProgresKegiatan::class, 'id_kegiatan', 'id_kegiatan');
    }
}
