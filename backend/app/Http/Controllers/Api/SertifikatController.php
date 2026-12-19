<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Sertifikat;
use App\Models\Pelatihan;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Barryvdh\DomPDF\Facade\Pdf;

class SertifikatController extends Controller
{
    // Menampilkan data sertifikat
    public function index(Request $request)
    {
        $user = auth('api')->user();

        if (!$user) {
            return response()->json([
                'message' => 'Anda belum login.'
            ], 401);
        }

        $query = Sertifikat::with(['user', 'pelatihan']);

        if (strtolower($user->role) === 'guru') {
            $query->where('user_id', $user->id);
        } elseif (strtolower($user->role) !== 'admin') {
            return response()->json([
                'message' => 'Anda tidak memiliki akses.'
            ], 403);
        }

        return response()->json([
            'data' => $query->latest()->get()
        ]);
    }


    // Admin menerbitkan sertifikat
    public function store(Request $request)
    {
        $user = auth('api')->user();

       if (!$user || strtolower($user->role) !== 'admin') {
            return response()->json([
                'message' => 'Hanya Admin yang dapat menerbitkan sertifikat.'
            ], 403);
        }

        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'pelatihan_id' => 'required|exists:pelatihan,id',
            'nomor_sertifikat' => 'required|string|max:255|unique:sertifikat,nomor_sertifikat',
            'tanggal_terbit' => 'required|date',
        ]);

        $guru = User::findOrFail($validated['user_id']);
        $pelatihan = Pelatihan::findOrFail($validated['pelatihan_id']);

        if (strtolower($guru->role) !== 'guru') {
            return response()->json([
                'message' => 'Penerima sertifikat harus merupakan akun Guru.'
            ], 422);
        }

        // Membuat data sertifikat
        $sertifikat = Sertifikat::create([
            'user_id' => $guru->id,
            'pelatihan_id' => $pelatihan->id,
            'nomor_sertifikat' => $validated['nomor_sertifikat'],
            'nama_peserta' => $guru->name,
            'judul_pelatihan' => $pelatihan->nama_pelatihan,
            'tanggal_terbit' => $validated['tanggal_terbit'],
        ]);

        // Membuat file PDF
        $pdf = Pdf::loadView('sertifikat.template', [
            'sertifikat' => $sertifikat
        ])->setPaper('a4', 'landscape');

        // Menyimpan PDF ke storage
        $namaFile = 'sertifikat_' . $sertifikat->id . '.pdf';
        $lokasiFile = 'sertifikat/' . $namaFile;

        Storage::disk('public')->put(
            $lokasiFile,
            $pdf->output()
        );

        // Menyimpan lokasi PDF ke database
        $sertifikat->update([
            'file_sertifikat' => $lokasiFile
        ]);

        return response()->json([
            'message' => 'Sertifikat berhasil diterbitkan dan PDF berhasil dibuat.',
            'data' => $sertifikat
        ], 201);
    }

   
// Mengunduh sertifikat
public function download($id)
{
    $user = auth('api')->user();

    if (!$user) {
        return response()->json([
            'message' => 'Anda belum login.'
        ], 401);
    }

    $sertifikat = Sertifikat::findOrFail($id);

    if (
        strtolower($user->role) === 'guru' &&
        (int) $sertifikat->user_id !== (int) $user->id
    ) {
        return response()->json([
            'message' => 'Anda tidak memiliki akses.'
        ], 403);
    }

    if (!in_array(strtolower($user->role), ['guru', 'admin'])) {
        return response()->json([
            'message' => 'Anda tidak memiliki akses.'
        ], 403);
    }

    // Membuat ulang PDF menggunakan template terbaru
    $pdf = Pdf::loadView('sertifikat.template', [
        'sertifikat' => $sertifikat
    ])->setPaper('a4', 'landscape');

    // Langsung mengunduh PDF terbaru
    return $pdf->download(
        'sertifikat_' . $sertifikat->id . '.pdf'
    );
}

    // Admin menghapus sertifikat
    public function destroy($id)
    {
        $user = auth('api')->user();

        if (!$user || strtolower($user->role) !== 'admin') {
            return response()->json([
                'message' => 'Hanya Admin yang dapat menghapus sertifikat.'
            ], 403);
        }

        $sertifikat = Sertifikat::findOrFail($id);

        if ($sertifikat->file_sertifikat) {
            Storage::disk('public')->delete(
                $sertifikat->file_sertifikat
            );
        }

        $sertifikat->delete();

        return response()->json([
            'message' => 'Sertifikat berhasil dihapus.'
        ]);
    }
}
