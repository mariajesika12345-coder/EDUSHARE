<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HasilKaryaLike extends Model
{
    protected $table = 'hasil_karya_likes';

    protected $fillable = [
        'hasil_karya_id',
        'user_id',
    ];

    public function hasilKarya(): BelongsTo
    {
        return $this->belongsTo(HasilKarya::class, 'hasil_karya_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}