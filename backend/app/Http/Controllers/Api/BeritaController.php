<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BeritaController extends Controller
{
    // ADMIN MELIHAT SEMUA BERITA
    public function index()
    {
        $berita = Berita::latest()->get()->map(function ($item) {
            $item->foto_url = $item->foto
                ? asset('storage/' . $item->foto)
                : null;

            return $item;
        });

        return response()->json([
            'success' => true,
            'data' => $berita
        ]);
    }

    // MENAMBAH BERITA
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'nullable|string|max:255',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'tanggal' => 'required|date',
            'deskripsi' => 'required|string',
            'link' => 'nullable|url|max:255',
            'status' => 'required|in:Draft,Publikasi',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')
                ->store('berita', 'public');
        }

        $berita = Berita::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Berita berhasil ditambahkan.',
            'data' => $berita
        ], 201);
    }

    // MENGEDIT BERITA
    public function update(Request $request, $id)
    {
        $berita = Berita::findOrFail($id);

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'nullable|string|max:255',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'tanggal' => 'required|date',
            'deskripsi' => 'required|string',
            'link' => 'nullable|url|max:255',
            'status' => 'required|in:Draft,Publikasi',
        ]);

        if ($request->hasFile('foto')) {
            if ($berita->foto) {
                Storage::disk('public')->delete($berita->foto);
            }

            $validated['foto'] = $request->file('foto')
                ->store('berita', 'public');
        }

        $berita->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Berita berhasil diperbarui.',
            'data' => $berita
        ]);
    }

    // MENGHAPUS BERITA
    public function destroy($id)
    {
        $berita = Berita::findOrFail($id);

        if ($berita->foto) {
            Storage::disk('public')->delete($berita->foto);
        }

        $berita->delete();

        return response()->json([
            'success' => true,
            'message' => 'Berita berhasil dihapus.'
        ]);
    }

    // BERITA PUBLIK UNTUK LANDING PAGE
    public function publicIndex()
    {
        $berita = Berita::where('status', 'Publikasi')
            ->orderBy('tanggal', 'desc')
            ->get()
            ->map(function ($item) {
                $item->foto_url = $item->foto
                    ? asset('storage/' . $item->foto)
                    : null;

                return $item;
            });

        return response()->json([
            'success' => true,
            'data' => $berita
        ]);
    }
}