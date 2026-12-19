
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sertifikat', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('pelatihan_id')->constrained('pelatihan')->cascadeOnDelete();
            $table->string('nomor_sertifikat')->unique();
            $table->string('nama_peserta');
            $table->string('judul_pelatihan');
            $table->string('file_sertifikat')->nullable();
            $table->date('tanggal_terbit');
            $table->timestamps();

            $table->unique(['user_id', 'pelatihan_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sertifikat');
    }
};
