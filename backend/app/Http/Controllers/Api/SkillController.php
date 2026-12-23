<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    // Mengambil semua data skill
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Skill::latest()->get()
        ]);
    }

    // Menambahkan data skill
    public function store(Request $request)
    {
        if (auth('api')->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses.'
            ], 403);
        }

        $validated = $request->validate([
            'kategori' => 'required|string|max:255',
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
        ]);

        $skill = Skill::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data skill berhasil ditambahkan.',
            'data' => $skill
        ], 201);
    }

    // Mengubah data skill
    public function update(Request $request, $id)
    {
        if (auth('api')->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses.'
            ], 403);
        }

        $skill = Skill::find($id);

        if (!$skill) {
            return response()->json([
                'success' => false,
                'message' => 'Data skill tidak ditemukan.'
            ], 404);
        }

        $validated = $request->validate([
            'kategori' => 'required|string|max:255',
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
        ]);

        $skill->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Data skill berhasil diperbarui.',
            'data' => $skill
        ]);
    }

    // Menghapus data skill
    public function destroy($id)
    {
        if (auth('api')->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses.'
            ], 403);
        }

        $skill = Skill::find($id);

        if (!$skill) {
            return response()->json([
                'success' => false,
                'message' => 'Data skill tidak ditemukan.'
            ], 404);
        }

        $skill->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data skill berhasil dihapus.'
        ]);
    }
}
