<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PendaftaranPelatihanController;
use App\Http\Controllers\Api\MateriController;
use App\Http\Controllers\Api\PelatihanController;
use App\Http\Controllers\Api\EvaluasiPelatihanController;
use App\Http\Controllers\Api\HasilKaryaController;

// API REGISTER
Route::post('/register', [AuthController::class, 'register']);

// API LOGIN
Route::post('/login', [AuthController::class, 'login']);

// API LOGOUT
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

// API TEST
Route::get('/test', function () {
    return response()->json([
        'message' => 'Backend Laravel berhasil terhubung!'
    ]);
});

// API PENDAFTARAN PELATIHAN

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/hasil-karya/import-zip', [HasilKaryaController::class, 'importZip']);
    // API HASIL KARYA
    Route::post('/hasil-karya', [HasilKaryaController::class, 'store']);
    Route::get('/hasil-karya/saya', [HasilKaryaController::class, 'mine']);
    Route::get('/hasil-karya', [HasilKaryaController::class, 'index']);
    Route::put('/hasil-karya/{id}/status', [HasilKaryaController::class, 'updateStatus']);
    Route::get('/hasil-karya/{id}/download', [HasilKaryaController::class, 'download']);

    // EVALUASI PELATIHAN
    Route::post('/evaluasi-pelatihan', [EvaluasiPelatihanController::class, 'store']);
    Route::get('/evaluasi-pelatihan', [EvaluasiPelatihanController::class, 'index']);
    Route::get('/evaluasi-pelatihan/{id}', [EvaluasiPelatihanController::class, 'show']);

    // Admin melihat data semua guru
    Route::get('/guru', [AuthController::class, 'indexGuru']);

    // Guru mendaftar pelatihan
    Route::post('/pendaftaran-pelatihan', [PendaftaranPelatihanController::class, 'store']);

    // Admin melihat daftar peserta
    Route::get('/pendaftaran-pelatihan', [PendaftaranPelatihanController::class, 'index']);

    // Admin mengubah status pendaftaran
    Route::put('/pendaftaran-pelatihan/{id}/status', [PendaftaranPelatihanController::class, 'updateStatus']);


    // Admin menghapus pendaftaran
    Route::delete('/pendaftaran-pelatihan/{id}', [PendaftaranPelatihanController::class, 'destroy']);

    // ADMIN KELOLA DATA PELATIHAN
    Route::get('/pelatihan', [PelatihanController::class, 'index']);
    Route::post('/pelatihan', [PelatihanController::class, 'store']);
    Route::put('/pelatihan/{id}', [PelatihanController::class, 'update']);
    Route::delete('/pelatihan/{id}', [PelatihanController::class, 'destroy']);

});

// API MATERI
Route::get('/materi', [MateriController::class, 'index']);
Route::post('/materi', [MateriController::class, 'store']);
Route::put('/materi/{id}', [MateriController::class, 'update']);
Route::delete('/materi/{id}', [MateriController::class, 'destroy']);