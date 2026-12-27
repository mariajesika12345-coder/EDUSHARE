<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HasilKarya;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use ZipArchive;
use App\Models\HasilKaryaLike;

class HasilKaryaController extends Controller
{
   // GURU MEMBERIKAN ATAU MEMBATALKAN LIKE PADA KARYA.
public function toggleLike(Request $request, $id)
{
    abort_unless(
        $request->user()->role === 'guru',
        403,
        'Hanya guru yang dapat menyukai karya.'
    );

    $karya = HasilKarya::findOrFail($id);

    abort_unless(
        $karya->status === 'Disetujui',
        422,
        'Karya ini belum dapat disukai.'
    );

    $like = HasilKaryaLike::where('hasil_karya_id', $karya->id)
        ->where('user_id', $request->user()->id)
        ->first();

    if ($like) {
        $like->delete();
        $isLiked = false;
        $message = 'Like berhasil dibatalkan.';
    } else {
        HasilKaryaLike::create([
            'hasil_karya_id' => $karya->id,
            'user_id' => $request->user()->id,
        ]);

        $isLiked = true;
        $message = 'Karya berhasil disukai.';
    }

    return response()->json([
        'success' => true,
        'message' => $message,
        'is_liked' => $isLiked,
        'likes_count' => $karya->likes()->count(),
    ]);
} 
// HASIL KARYA YANG SUDAH DISETUJUI UNTUK LANDING PAGE
public function publicIndex()
{
    $karya = HasilKarya::with('user:id,name')
    ->withCount('likes')
        ->where('status', 'Disetujui')
        ->latest()
        ->get()
        ->map(function ($item) {
            $item->file_url = asset('storage/' . $item->file_path);

            $item->nama_pemilik = $item->nama_pemilik
                ?? $item->nama_peserta
                ?? 'Peserta Pelatihan';

            return $item;
        });

    return response()->json([
        'success' => true,
        'data' => $karya,
    ], 200);
}    
    // ADMIN MELIHAT SEMUA KARYA, GURU MELIHAT KARYA UNTUK VERIFIKASI.
    public function index(Request $request)
    {
$query = HasilKarya::with('user:id,name')
    ->withCount('likes')
    ->withExists([
        'likes as is_liked' => function ($query) use ($request) {
            $query->where('user_id', $request->user()->id);
        },
    ]);
        if ($request->user()->role !== 'admin') {
            $query->whereIn('status', [
                'Menunggu verifikasi',
                'Disetujui',
            ]);
        }

        return response()->json([
            'message' => 'Data karya peserta berhasil diambil.',
            'data' => $query->latest()->get(),
        ], 200);
    }

    // GURU MENGUNGGAH KARYA BARU.
    public function store(Request $request)
    {
        abort_unless(
            $request->user()->role === 'guru',
            403,
            'Hanya guru yang dapat mengunggah karya.'
        );

        $validated = $request->validate([
            'pelatihan_id' => 'required|exists:pelatihan,id',
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'file' => 'required|file|mimes:pdf,doc,docx,ppt,pptx,xls,xlsx,jpg,jpeg,png,mp4|max:102400',
        ]);

        // Memastikan pelatihan sudah selesai.
        $pelatihan = \App\Models\Pelatihan::findOrFail(
            $validated['pelatihan_id']
        );

        abort_unless(
            strtolower($pelatihan->status) === 'selesai',
            422,
            'Karya hanya dapat diunggah setelah pelatihan selesai.'
        );

        $file = $request->file('file');

        $path = $file->store(
            'hasil-karya/' . $request->user()->id,
            'public'
        );

        $karya = HasilKarya::create([
            'user_id' => $request->user()->id,
            'pelatihan_id' => $pelatihan->id,
            'nama_peserta' => $request->user()->name,
            'nama_pemilik' => $request->user()->name,
            'judul' => $validated['judul'],
            'deskripsi' => $validated['deskripsi'] ?? null,
            'nama_file' => $file->getClientOriginalName(),
            'file_path' => $path,
            'tipe_file' => $file->getClientOriginalExtension(),
            'ukuran_file' => $file->getSize(),
            'status' => 'Menunggu verifikasi',
            'sumber' => 'unggahan',
        ]);

        return response()->json([
            'message' => 'Hasil karya berhasil diunggah dan menunggu verifikasi admin.',
            'data' => $karya->load('user:id,name', 'pelatihan'),
        ], 201);
    }
    // GURU MELIHAT KARYA MILIKNYA BERDASARKAN PELATIHAN.
    public function mine(Request $request)
    {
        abort_unless(
            $request->user()->role === 'guru',
            403,
            'Akses hanya untuk guru.'
        );

        $query = HasilKarya::where('user_id', $request->user()->id)
            ->with('user:id,name', 'pelatihan');

        if ($request->filled('pelatihan_id')) {
            $query->where('pelatihan_id', $request->pelatihan_id);
        }

        $karya = $query->latest()->get();

        return response()->json($karya);
    }

    // ADMIN MENGIMPOR KARYA DARI ARSIP PELATIHAN.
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
            for ($i = 0; $i < $zip->numFiles; $i++) {
                $namaEntry = str_replace('\\', '/', $zip->getNameIndex($i));

                if (
                    !$namaEntry ||
                    str_ends_with($namaEntry, '/') ||
                    str_starts_with($namaEntry, '/') ||
                    preg_match('/(^|\/)\.\.(\/|$)/', $namaEntry)
                ) {
                    continue;
                }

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
                if ($hapusFolderUtama) {
                    array_shift($bagian);
                }

                $namaPeserta = count($bagian) < 2
                    ? 'Peserta Umum'
                    : $bagian[0];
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
                    'nama_pemilik' => $namaPeserta,
                    'judul' => pathinfo($namaFile, PATHINFO_FILENAME),
                    'deskripsi' => 'Karya hasil impor dari arsip pelatihan.',
                    'nama_file' => $namaFile,
                    'file_path' => $path,
                    'tipe_file' => mime_content_type($disk->path($path))
                        ?: 'application/octet-stream',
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

    // ADMIN MENGUBAH STATUS KARYA.
    public function updateStatus(Request $request, $id)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Akses hanya untuk admin.'
        );

        $validated = $request->validate([
            'status' => 'required|in:Disetujui,Ditolak',
            'catatan_admin' => 'nullable|string',
        ]);

        $karya = HasilKarya::findOrFail($id);
        $karya->update([
            'status' => $validated['status'],
            'catatan_admin' => $validated['catatan_admin'] ?? null,
        ]);

        return response()->json([
            'message' => 'Status hasil karya berhasil diperbarui.',
            'data' => $karya->load('user:id,name'),
        ], 200);
    }

    // ADMIN MENGIMPOR HASIL KARYA DARI FILE ZIP GOOGLE DRIVE.
    public function importZip(Request $request)
    {
        abort_unless(
            $request->user()->role === 'admin',
            403,
            'Hanya admin yang dapat mengimpor hasil karya.'
        );

        $request->validate([
            'file' => 'required|file|mimes:zip|max:512000',
        ]);

        $zip = new ZipArchive();
        if ($zip->open($request->file('file')->getRealPath()) !== true) {
            return response()->json([
                'message' => 'File ZIP tidak dapat dibuka.',
            ], 422);
        }

        $daftarFile = [];
        $folderUtama = [];
        $folderKedua = [];

        for ($i = 0; $i < $zip->numFiles; $i++) {
            $stat = $zip->statIndex($i);
            $nama = str_replace('\\', '/', $stat['name']);

            if (str_ends_with($nama, '/')) {
                continue;
            }

            $bagian = array_values(array_filter(
                explode('/', trim($nama, '/')),
                fn($item) => $item !== '' && $item !== '.'
            ));

            if (in_array('..', $bagian, true) || count($bagian) < 2) {
                continue;
            }

            $daftarFile[] = [
                'nama' => $nama,
                'bagian' => $bagian,
                'ukuran' => $stat['size'],
            ];
            $folderUtama[$bagian[0]] = true;
            $folderKedua[$bagian[1]] = true;
        }

        $lewatiFolderUtama = count($folderUtama) === 1
            && count($folderKedua) > 1;
        $berhasil = 0;
        $dilewati = 0;
        $ekstensiDiizinkan = [
            'pdf',
            'doc',
            'docx',
            'ppt',
            'pptx',
            'xls',
            'xlsx',
            'jpg',
            'jpeg',
            'png',
            'mp4',
        ];

        foreach ($daftarFile as $item) {
            $bagian = $item['bagian'];
            $indeksPemilik = $lewatiFolderUtama ? 1 : 0;

            if (!isset($bagian[$indeksPemilik + 1])) {
                $dilewati++;
                continue;
            }

            $namaPemilik = $bagian[$indeksPemilik];
            $namaFile = basename($item['nama']);
            $ekstensi = strtolower(pathinfo($namaFile, PATHINFO_EXTENSION));

            if (
                !in_array($ekstensi, $ekstensiDiizinkan, true) ||
                $item['ukuran'] > 100 * 1024 * 1024
            ) {
                $dilewati++;
                continue;
            }

            $stream = $zip->getStream($item['nama']);
            if (!$stream) {
                $dilewati++;
                continue;
            }

            $path = 'hasil-karya/import/' . Str::slug($namaPemilik) . '/'
                . Str::uuid() . '.' . $ekstensi;
            $tersimpan = Storage::disk('public')->put($path, $stream);
            fclose($stream);

            if (!$tersimpan) {
                $dilewati++;
                continue;
            }

            HasilKarya::create([
                'user_id' => null,
                'nama_pemilik' => $namaPemilik,
                'nama_peserta' => $namaPemilik,
                'judul' => pathinfo($namaFile, PATHINFO_FILENAME),
                'deskripsi' => 'Diimpor dari Google Drive.',
                'nama_file' => $namaFile,
                'file_path' => $path,
                'tipe_file' => $ekstensi,
                'ukuran_file' => $item['ukuran'],
                'status' => 'Disetujui',
                'sumber' => 'impor',
            ]);

            $berhasil++;
        }

        $zip->close();

        return response()->json([
            'message' => 'Proses import hasil karya selesai.',
            'berhasil' => $berhasil,
            'dilewati' => $dilewati,
        ]);
    }

    // MENGUNDUH FILE KARYA.
    public function download(Request $request, $id)
    {
        $karya = HasilKarya::findOrFail($id);
        $user = $request->user();
        $isAdmin = $user->role === 'admin';
        $isOwner = $karya->user_id === $user->id;
        $isApproved = $karya->status === 'Disetujui';

        abort_unless(
            $isAdmin || $isOwner || $isApproved,
            403,
            'Kamu tidak memiliki akses untuk mengunduh karya ini.'
        );
        abort_unless(
            Storage::disk('public')->exists($karya->file_path),
            404,
            'File karya tidak ditemukan.'
        );

        return response()->download(
            Storage::disk('public')->path($karya->file_path),
            $karya->nama_file
        );
    }

    // ADMIN MENGHAPUS KARYA.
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
