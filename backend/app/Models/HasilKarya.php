<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HasilKarya extends Model
{
    protected $table = 'hasil_karya';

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
