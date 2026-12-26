<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Galeri;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GaleriController extends Controller
{
    // Menampilkan seluruh dokumentasi galeri
    // Bisa diakses publik untuk landing page
    public function index()
    {
        $galeri = Galeri::latest()->get()->map(function ($item) {
            $item->file_url = asset('storage/' . $item->file);
            return $item;
        });

        return response()->json([
            'success' => true,
            'data' => $galeri
        ]);
    }

    // Menampilkan detail dokumentasi
    public function show(string $id)
    {
        $galeri = Galeri::findOrFail($id);

        $galeri->file_url = asset('storage/' . $galeri->file);

        return response()->json([
            'success' => true,
            'data' => $galeri
        ]);
    }

    // Menambahkan dokumentasi foto atau video
    public function store(Request $request)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'file' => 'required|file|mimes:jpg,jpeg,png,webp,mp4,mov|max:51200',
            'tipe_file' => 'required|in:foto,video',
        ]);

        $file = $request->file('file');
        $isVideo = str_starts_with($file->getMimeType(), 'video/');

        if (($validated['tipe_file'] === 'video') !== $isVideo) {
            return response()->json([
                'success' => false,
                'message' => 'Tipe file tidak sesuai dengan file yang diunggah.'
            ], 422);
        }

        $path = $file->store('galeri', 'public');

        $galeri = Galeri::create([
            'judul' => $validated['judul'],
            'deskripsi' => $validated['deskripsi'] ?? null,
            'file' => $path,
            'tipe_file' => $validated['tipe_file'],
        ]);

        $galeri->file_url = asset('storage/' . $galeri->file);

        return response()->json([
            'success' => true,
            'message' => 'Dokumentasi berhasil ditambahkan.',
            'data' => $galeri
        ], 201);
    }

    // Mengedit dokumentasi
    public function update(Request $request, string $id)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $galeri = Galeri::findOrFail($id);

        $validated = $request->validate([
            'judul' => 'sometimes|required|string|max:255',
            'deskripsi' => 'nullable|string',
            'file' => 'sometimes|required|file|mimes:jpg,jpeg,png,webp,mp4,mov|max:51200',
            'tipe_file' => 'sometimes|required|in:foto,video',
        ]);

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $tipeFile = $validated['tipe_file'] ?? $galeri->tipe_file;
            $isVideo = str_starts_with($file->getMimeType(), 'video/');

            if (($tipeFile === 'video') !== $isVideo) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tipe file tidak sesuai dengan file yang diunggah.'
                ], 422);
            }

            $pathBaru = $file->store('galeri', 'public');

            Storage::disk('public')->delete($galeri->file);

            $galeri->file = $pathBaru;
            $galeri->tipe_file = $tipeFile;
        } elseif (isset($validated['tipe_file'])) {
            $galeri->tipe_file = $validated['tipe_file'];
        }

        if (isset($validated['judul'])) {
            $galeri->judul = $validated['judul'];
        }

        if (array_key_exists('deskripsi', $validated)) {
            $galeri->deskripsi = $validated['deskripsi'];
        }

        $galeri->save();

        $galeri->file_url = asset('storage/' . $galeri->file);

        return response()->json([
            'success' => true,
            'message' => 'Dokumentasi berhasil diperbarui.',
            'data' => $galeri
        ]);
    }

    // Menghapus dokumentasi
    public function destroy(Request $request, string $id)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $galeri = Galeri::findOrFail($id);

        Storage::disk('public')->delete($galeri->file);

        $galeri->delete();

        return response()->json([
            'success' => true,
            'message' => 'Dokumentasi berhasil dihapus.'
        ]);
    }
}
