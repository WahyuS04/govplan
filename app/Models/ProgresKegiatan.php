<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProgresKegiatan extends Model
{
    protected $table = 'progres_kegiatan';
    protected $primaryKey = 'id_progres';

    protected $fillable = [
        'id_kegiatan', 'catatan_laporan', 'lampiran_file', 'persentase', 'tanggal_lapor',
    ];

    protected $casts = [
        'tanggal_lapor' => 'datetime',
    ];

    public $timestamps = false;

    public function kegiatan()
    {
        return $this->belongsTo(Kegiatan::class, 'id_kegiatan', 'id_kegiatan');
    }
}
