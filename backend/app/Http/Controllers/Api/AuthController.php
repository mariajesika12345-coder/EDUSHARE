<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    // REGISTER GURU
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'role' => 'guru',
        ]);

        $token = JWTAuth::fromUser($user);

        return response()->json([
            'message' => 'Registrasi berhasil!',
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    // LOGIN GURU DAN ADMIN
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $credentials = [
            'email' => $validated['email'],
            'password' => $validated['password'],
        ];
        // Memeriksa email dan password pengguna
        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah!'],
            ]);
        }

        // Membuat token JWT untuk pengguna
        $token = JWTAuth::fromUser($user);

        return response()->json([
            'message' => 'Login berhasil!',
            'user' => $user,
            'token' => $token,
            'token_type' => 'bearer',
        ]);
    }

    // ADMIN MELIHAT DATA SEMUA GURU
    public function indexGuru(Request $request)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $guru = User::where('role', 'guru')
            ->select('id', 'name', 'email', 'created_at')
            ->latest()
            ->get();

        return response()->json($guru);
    }

    // ADMIN MENAMBAHKAN AKUN GURU
    public function storeGuru(Request $request)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        $guru = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'role' => 'guru',
            'harus_ganti_password' => true,
        ]);

        return response()->json([
            'message' => 'Akun guru berhasil ditambahkan!',
            'guru' => [
                'id' => $guru->id,
                'name' => $guru->name,
                'email' => $guru->email,
            ],
        ], 201);
    }

    // GURU MENGGANTI PASSWORD
    public function gantiPassword(Request $request)
    {
        $user = $request->user();

        abort_unless(
            $user->role === 'guru',
            403,
            'Akses hanya untuk guru.'
        );

        abort_unless(
            $user->harus_ganti_password,
            403,
            'Password akun sudah diperbarui.'
        );

        $validated = $request->validate([
            'password_lama' => 'required|string',
            'password_baru' => 'required|string|min:8|confirmed',
        ]);

        if (!Hash::check($validated['password_lama'], $user->password)) {
            throw ValidationException::withMessages([
                'password_lama' => ['Password lama tidak sesuai.'],
            ]);
        }

        $user->password = $validated['password_baru'];
        $user->harus_ganti_password = false;
        $user->save();

        return response()->json([
            'message' => 'Password berhasil diganti!',
            'harus_ganti_password' => false,
        ]);
    }

    // LOGOUT
    public function logout(Request $request)
    {
        JWTAuth::invalidate(JWTAuth::getToken());

        return response()->json([
            'message' => 'Logout berhasil!',
        ]);
    }
}
