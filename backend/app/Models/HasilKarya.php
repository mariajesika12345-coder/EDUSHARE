<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HasilKarya extends Model
{
    protected $table = 'hasil_karya';

    protected $fillable = [
        'user_id',
        'pelatihan_id',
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

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pelatihan(): BelongsTo
    {
        return $this->belongsTo(Pelatihan::class, 'pelatihan_id');
    }
    public function likes(): HasMany
{
    return $this->hasMany(HasilKaryaLike::class, 'hasil_karya_id');
}
}