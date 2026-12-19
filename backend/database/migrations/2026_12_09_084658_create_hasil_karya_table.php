
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hasil_karya', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            $table->string('judul');
            $table->text('deskripsi')->nullable();

            $table->string('nama_file');
            $table->string('file_path');
            $table->string('tipe_file', 50)->nullable();
            $table->unsignedBigInteger('ukuran_file')->nullable();

            $table->enum('status', [
                'Menunggu verifikasi',
                'Disetujui',
                'Ditolak'
            ])->default('Menunggu verifikasi');

            $table->text('catatan_admin')->nullable();

            $table->timestamps();
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hasil_karya');
    }
};
