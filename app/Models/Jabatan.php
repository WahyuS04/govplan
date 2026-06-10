<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Jabatan extends Model
{
    protected $table = 'jabatan';
    protected $primaryKey = 'id_jabatan';

    protected $fillable = ['nama_jabatan', 'level_akses'];

    public $timestamps = false;

    public function pegawai()
    {
        return $this->hasMany(Pegawai::class, 'id_jabatan', 'id_jabatan');
    }

    // Accessor
    public function getIdAttribute()
    {
        return $this->id_jabatan;
    }

    public function getNamaAttribute()
    {
        return $this->nama_jabatan;
    }
}
