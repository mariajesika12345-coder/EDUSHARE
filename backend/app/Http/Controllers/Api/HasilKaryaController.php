<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HasilKarya;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use ZipArchive;


class HasilKaryaController extends Controller
{
   
// MENAMPILKAN KARYA PESERTA
public function index(Request $request)
{
    $query = HasilKarya::latest();

    // Guru dapat melihat karya yang menunggu verifikasi
    // dan karya yang sudah disetujui Admin.
    if ($request->user()->role === 'guru') {
        $query->whereIn('status', [
            'Menunggu verifikasi',
            'Disetujui'
        ]);
    }

    $karya = $query->get();

    return response()->json([
        'message' => 'Data karya peserta berhasil diambil.',
        'data' => $karya,
    ], 200);
}


    // GURU MENGUNGGAH KARYA BARU
    public function store(Request $request)
    {
        abort_unless(
            $request->user()->role === 'guru',
            403,
            'Akses hanya untuk guru.'
        );

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'file' => 'required|file|max:51200',
        ]);

        $file = $request->file('file');
        $path = $file->store('karya-peserta', 'public');

        $karya = HasilKarya::create([
            'user_id' => $request->user()->id,
            'nama_peserta' => $request->user()->name,
            'judul' => $validated['judul'],
            'deskripsi' => $validated['deskripsi'] ?? null,
            'nama_file' => $file->getClientOriginalName(),
            'file_path' => $path,
            'tipe_file' => $file->getClientMimeType(),
            'ukuran_file' => $file->getSize(),
            'sumber' => 'unggahan',
        ]);

        return response()->json([
            'message' => 'Karya berhasil diunggah.',
            'data' => $karya,
        ], 201);
    }

    
public function import(Request $request)
{
    abort_unless(
        $request->user()->role === 'admin',
        403,
        'Akses hanya untuk admin.'
    );

    $request->validate([
        'zip_file' => 'required|file|mimes:zip|max:204800',
    ]);

    $zip = new ZipArchive();

    if ($zip->open($request->file('zip_file')->getRealPath()) !== true) {
        return response()->json([
            'message' => 'File ZIP tidak dapat dibuka.',
        ], 422);
    }

    $disk = Storage::disk('public');
    $jumlah = 0;
    $daftarFile = [];

    try {
        // Ambil daftar file dari ZIP
        for ($i = 0; $i < $zip->numFiles; $i++) {
            $namaEntry = str_replace(
                '\\',
                '/',
                $zip->getNameIndex($i)
            );

            if (
                !$namaEntry ||
                str_ends_with($namaEntry, '/') ||
                str_starts_with($namaEntry, '/') ||
                preg_match('/(^|\/)\.\.(\/|$)/', $namaEntry)
            ) {
                continue;
            }

            // Abaikan file sistem
            if (
                str_starts_with($namaEntry, '__MACOSX/') ||
                basename($namaEntry) === '.DS_Store'
            ) {
                continue;
            }

            $daftarFile[] = [
                'index' => $i,
                'path' => $namaEntry,
            ];
        }

        // Periksa apakah ada satu folder utama tambahan
        $folderUtama = [];

        foreach ($daftarFile as $file) {
            $bagian = explode('/', $file['path']);
            $folderUtama[$bagian[0]] = true;
        }

        $hapusFolderUtama = false;

        if (count($folderUtama) === 1) {
            foreach ($daftarFile as $file) {
                if (count(explode('/', $file['path'])) < 2) {
                    $hapusFolderUtama = false;
                    break;
                }

                $hapusFolderUtama = true;
            }
        }

        DB::beginTransaction();

        foreach ($daftarFile as $file) {
            $bagian = explode('/', $file['path']);

            // Hapus folder utama jika memang ada
            if ($hapusFolderUtama) {
                array_shift($bagian);
            }

            if (count($bagian) < 2) {
                $namaPeserta = 'Peserta Umum';
            } else {
                $namaPeserta = $bagian[0];
            }

            $namaFile = basename($file['path']);
            $isiFile = $zip->getFromIndex($file['index']);

            if ($isiFile === false || $namaFile === '') {
                continue;
            }

            $path = 'karya-peserta/' . uniqid() . '_' . $namaFile;

            $disk->put($path, $isiFile);

            HasilKarya::create([
                'user_id' => null,
                'nama_peserta' => $namaPeserta,
                'judul' => pathinfo(
                    $namaFile,
                    PATHINFO_FILENAME
                ),
                'deskripsi' => 'Karya hasil impor dari arsip pelatihan.',
                'nama_file' => $namaFile,
                'file_path' => $path,
                'tipe_file' => mime_content_type(
                    $disk->path($path)
                ) ?: 'application/octet-stream',
                'ukuran_file' => $disk->size($path),
                'status' => 'Menunggu verifikasi',
                'sumber' => 'impor',
            ]);

            $jumlah++;
        }

        DB::commit();

    } catch (\Throwable $e) {
        DB::rollBack();
        $zip->close();

       Log::error('Impor karya gagal: ' . $e->getMessage());

        return response()->json([
            'message' => 'Impor karya gagal. Periksa log backend.',
        ], 500);
    }

    $zip->close();

    return response()->json([
        'message' => 'Impor karya peserta berhasil.',
        'jumlah_file' => $jumlah,
    ], 200);
}

       // MENGUNDUH FILE KARYA
    public function download($id)
    {
        $karya = HasilKarya::findOrFail($id);

        $filePath = storage_path('app/public/' . $karya->file_path);

        if (!file_exists($filePath)) {
            abort(404, 'File karya tidak ditemukan.');
        }

        return response()->download(
            $filePath,
            $karya->nama_file
        );
    }

    // ADMIN MENGUBAH STATUS KARYA
    public function updateStatus(Request $request, $id)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $validated = $request->validate([
            'status' => 'required|in:Disetujui,Ditolak',
        ]);

        $karya = HasilKarya::findOrFail($id);
        $karya->status = $validated['status'];
        $karya->save();

        return response()->json([
            'message' => 'Status karya berhasil diperbarui.',
            'data' => $karya,
        ], 200);
    }

    // ADMIN MENGHAPUS KARYA
    public function destroy(Request $request, $id)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $karya = HasilKarya::findOrFail($id);

        Storage::disk('public')->delete($karya->file_path);

        $karya->delete();

        return response()->json([
            'message' => 'Karya peserta berhasil dihapus.',
        ], 200);
    }
}