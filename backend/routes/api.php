<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PendaftaranPelatihanController;
use App\Http\Controllers\Api\MateriController;
use App\Http\Controllers\Api\PelatihanController;
use App\Http\Controllers\Api\EvaluasiPelatihanController;
use App\Http\Controllers\Api\HasilKaryaController;
use App\Http\Controllers\Api\SertifikatController;
use App\Http\Controllers\Api\TestimoniController;
use App\Http\Controllers\Api\SkillController;

// REGISTER
Route::post('/register', [AuthController::class, 'register']);

// LOGIN
Route::post('/login', [AuthController::class, 'login']);

// API TEST
Route::get('/test', function () {
    return response()->json([
        'message' => 'Backend Laravel berhasil terhubung!'
    ]);
});

// MATERI PUBLIK
Route::get('/materi', [MateriController::class, 'index']);

// API YANG DILINDUNGI JWT
Route::middleware('auth:api')->group(function () {

    // LOGOUT
    Route::post('/logout', [AuthController::class, 'logout']);

    // GANTI PASSWORD
    Route::put('/ganti-password', [AuthController::class, 'gantiPassword']);

    // KELOLA DATA GURU
    Route::get('/guru', [AuthController::class, 'indexGuru']);
    Route::post('/guru', [AuthController::class, 'storeGuru']);

    // TESTIMONI
     Route::get('/testimoni', [TestimoniController::class, 'index']);
    Route::post('/testimoni', [TestimoniController::class, 'store']);
    Route::delete('/testimoni/{id}', [TestimoniController::class, 'destroy']);

    // PENGEMBANGAN SKILL
   Route::get('/skill', [SkillController::class, 'index']);
   Route::post('/skill', [SkillController::class, 'store']);
   Route::put('/skill/{id}', [SkillController::class, 'update']);
   Route::delete('/skill/{id}', [SkillController::class, 'destroy']);
    
    // SERTIFIKAT
    Route::get('/sertifikat', [SertifikatController::class, 'index']);
    Route::post('/sertifikat', [SertifikatController::class, 'store']);
    Route::get('/sertifikat/{id}/download', [SertifikatController::class, 'download']);
    Route::delete('/sertifikat/{id}', [SertifikatController::class, 'destroy']);

    // HASIL KARYA
    Route::post('/hasil-karya/import-zip', [HasilKaryaController::class, 'importZip']);
    Route::post('/hasil-karya', [HasilKaryaController::class, 'store']);
    Route::get('/hasil-karya/saya', [HasilKaryaController::class, 'mine']);
    Route::get('/hasil-karya', [HasilKaryaController::class, 'index']);
    Route::post('/hasil-karya/import', [HasilKaryaController::class, 'import']);
    Route::get('/hasil-karya/{id}/download', [HasilKaryaController::class, 'download']);
    Route::put('/hasil-karya/{id}/status', [HasilKaryaController::class, 'updateStatus']);
    Route::delete('/hasil-karya/{id}', [HasilKaryaController::class, 'destroy']);

    // EVALUASI PELATIHAN
    Route::post('/evaluasi-pelatihan', [EvaluasiPelatihanController::class, 'store']);
    Route::get('/evaluasi-pelatihan', [EvaluasiPelatihanController::class, 'index']);
    Route::get('/evaluasi-pelatihan/{id}', [EvaluasiPelatihanController::class, 'show']);

    // PENDAFTARAN PELATIHAN
    Route::post('/pendaftaran-pelatihan', [PendaftaranPelatihanController::class, 'store']);
    Route::get('/pendaftaran-pelatihan', [PendaftaranPelatihanController::class, 'index']);
    Route::put('/pendaftaran-pelatihan/{id}/status', [PendaftaranPelatihanController::class, 'updateStatus']);
    Route::delete('/pendaftaran-pelatihan/{id}', [PendaftaranPelatihanController::class, 'destroy']);

    // KELOLA PELATIHAN
    Route::get('/pelatihan', [PelatihanController::class, 'index']);
    Route::post('/pelatihan', [PelatihanController::class, 'store']);
    Route::put('/pelatihan/{id}', [PelatihanController::class, 'update']);
    Route::delete('/pelatihan/{id}', [PelatihanController::class, 'destroy']);

    // KELOLA MATERI
    Route::post('/materi', [MateriController::class, 'store']);
    Route::put('/materi/{id}', [MateriController::class, 'update']);
    Route::delete('/materi/{id}', [MateriController::class, 'destroy']);

});
