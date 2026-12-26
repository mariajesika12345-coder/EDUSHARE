<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Berita extends Model
{
    protected $table = 'beritas';

    protected $fillable = [
        'judul',
        'kategori',
        'foto',
        'tanggal',
        'deskripsi',
        'link',
        'status',
    ];

    protected $casts = [
        'tanggal' => 'date',
    ];
}