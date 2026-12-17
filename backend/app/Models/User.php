<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use PHPOpenSourceSaver\JWTAuth\Contracts\JWTSubject;

#[Fillable([
    'name',
    'email',
    'password',
    'role',
    'harus_ganti_password'
])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable;

    // ID pengguna yang dimasukkan ke dalam token JWT
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    // Informasi tambahan yang dimasukkan ke dalam token JWT
    public function getJWTCustomClaims(): array
    {
        return [
            'role' => $this->role,
        ];
    }

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'harus_ganti_password' => 'boolean',
        ];
    }
}
