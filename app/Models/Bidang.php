<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bidang extends Model
{
    protected $table = 'bidang';
    protected $primaryKey = 'id_bidang';

    protected $fillable = ['nama_bidang'];

    public $timestamps = false;

    public function pegawai()
    {
        return $this->hasMany(Pegawai::class, 'id_bidang', 'id_bidang');
    }

    public function getIdAttribute()
    {
        return $this->id_bidang;
    }

    public function getNamaAttribute()
    {
        return $this->nama_bidang;
    }
}
