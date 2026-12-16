<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
<<<<<<< HEAD
=======
use Illuminate\Database\Eloquent\Relations\BelongsTo;
>>>>>>> pengembangan-backend

class HasilKarya extends Model
{
    protected $table = 'hasil_karya';

<<<<<<< HEAD
    protected $fillable = [
        'user_id',
        'nama_peserta',
        'nama_pemilik',
        'judul',
        'deskripsi',
        'nama_file',
        'file_path',
        'tipe_file',
        'ukuran_file',
        'status',
        'catatan_admin',
        'sumber',
    ];
}
=======
   protected $fillable = [
    'user_id',
    'nama_pemilik',
    'judul',
    'deskripsi',
    'nama_file',
    'file_path',
    'tipe_file',
    'ukuran_file',
    'status',
    'catatan_admin',
];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
>>>>>>> pengembangan-backend
