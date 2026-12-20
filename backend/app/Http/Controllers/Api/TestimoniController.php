<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimoni;
use Illuminate\Http\Request;

class TestimoniController extends Controller
{
    // Menampilkan semua testimoni
    public function index()
    {
        $testimoni = Testimoni::with('user:id,name')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $testimoni
        ]);
    }

    public function store(Request $request)
{
    $validated = $request->validate([
        'isi' => 'required|string',
    ]);

    $user = auth('api')->user();

    $testimoni = Testimoni::create([
        'user_id' => $user->id,
        'nama' => $user->name,
        'isi' => $validated['isi'],
    ]);

    return response()->json([
        'success' => true,
        'message' => 'Testimoni berhasil dikirim.',
        'data' => $testimoni
    ], 201);
}

    // Menghapus testimoni
    public function destroy($id)
{
    // Hanya Admin yang boleh menghapus testimoni
    if (auth('api')->user()->role !== 'admin') {
        return response()->json([
            'success' => false,
            'message' => 'Anda tidak memiliki akses untuk menghapus testimoni.'
        ], 403);
    }

    $testimoni = Testimoni::find($id);

    if (!$testimoni) {
        return response()->json([
            'success' => false,
            'message' => 'Testimoni tidak ditemukan.'
        ], 404);
    }

    $testimoni->delete();

    return response()->json([
        'success' => true,
        'message' => 'Testimoni berhasil dihapus.'
    ]);
}
}
