<?php

namespace App\Http\Controllers\Api;

use Illuminate\Support\Str;
use App\Http\Controllers\Controller;
use App\Models\HasilKarya;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HasilKaryaController extends Controller
{
    // GURU MENGUNGGAH HASIL KARYA
    public function store(Request $request)
    {
        abort_unless(
            $request->user()->role === 'guru',
            403,
            'Hanya guru yang dapat mengunggah karya.'
        );

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'file' => 'required|file|mimes:pdf,doc,docx,ppt,pptx,xls,xlsx,jpg,jpeg,png,mp4|max:102400',
        ]);

        $file = $request->file('file');

        $path = $file->store(
            'hasil-karya/' . $request->user()->id,
            'public'
        );

        $karya = HasilKarya::create([
            'user_id' => $request->user()->id,
            'judul' => $validated['judul'],
            'deskripsi' => $validated['deskripsi'] ?? null,
            'nama_file' => $file->getClientOriginalName(),
            'file_path' => $path,
            'tipe_file' => $file->getClientOriginalExtension(),
            'ukuran_file' => $file->getSize(),
            'status' => 'Menunggu verifikasi',
        ]);

        return response()->json([
            'message' => 'Hasil karya berhasil diunggah dan menunggu verifikasi admin.',
            'data' => $karya->load('user:id,name'),
        ], 201);
    }

    // GURU MELIHAT KARYA MILIKNYA
    public function mine(Request $request)
    {
        abort_unless(
            $request->user()->role === 'guru',
            403,
            'Akses hanya untuk guru.'
        );

        $karya = HasilKarya::where('user_id', $request->user()->id)
            ->with('user:id,name')
            ->latest()
            ->get();

        return response()->json($karya);
    }

    // ADMIN MELIHAT SEMUA KARYA
    // GURU MELIHAT KARYA YANG SUDAH DISETUJUI
    public function index(Request $request)
    {
        $query = HasilKarya::with('user:id,name');

        if ($request->user()->role === 'admin') {
            $karya = $query->latest()->get();
        } else {
            $karya = $query
                ->where('status', 'Disetujui')
                ->latest()
                ->get();
        }

        return response()->json($karya);
    }

    // ADMIN MENYETUJUI ATAU MENOLAK KARYA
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
        ]);
    }

    // ADMIN IMPORT HASIL KARYA DARI FILE ZIP GOOGLE DRIVE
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

        $zip = new \ZipArchive();

        if ($zip->open($request->file('file')->getRealPath()) !== true) {
            return response()->json([
                'message' => 'File ZIP tidak dapat dibuka.'
            ], 422);
        }

        $daftarFile = [];
        $folderUtama = [];
        $folderKedua = [];
        $totalUkuran = 0;

        // MEMBACA ISI ZIP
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

            // Mencegah path berbahaya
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

        // Mendeteksi folder pembungkus ZIP jika ada
        $lewatiFolderUtama =
            count($folderUtama) === 1 &&
            count($folderKedua) > 1;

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
            'mp4'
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
                !in_array($ekstensi, $ekstensiDiizinkan) ||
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

            $path = 'hasil-karya/import/' .
                Str::slug($namaPemilik) . '/' .
                Str::uuid() . '.' . $ekstensi;

            $tersimpan = Storage::disk('public')->put($path, $stream);

            fclose($stream);

            if (!$tersimpan) {
                $dilewati++;
                continue;
            }

            HasilKarya::create([
                'user_id' => null,
                'nama_pemilik' => $namaPemilik,
                'judul' => pathinfo($namaFile, PATHINFO_FILENAME),
                'deskripsi' => 'Diimpor dari Google Drive.',
                'nama_file' => $namaFile,
                'file_path' => $path,
                'tipe_file' => $ekstensi,
                'ukuran_file' => $item['ukuran'],
                'status' => 'Disetujui',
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

    // MENGUNDUH FILE KARYA
    public function download(Request $request, $id)
    {
        $karya = HasilKarya::findOrFail($id);

        $isAdmin = $request->user()->role === 'admin';
        $isOwner = $karya->user_id === $request->user()->id;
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
}
