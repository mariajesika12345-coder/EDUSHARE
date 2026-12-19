
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('hasil_karya', function (Blueprint $table) {
            $table->string('nama_peserta')->nullable();
            $table->string('sumber')->default('unggahan');
        });
    }

    public function down(): void
    {
        Schema::table('hasil_karya', function (Blueprint $table) {
            $table->dropColumn(['nama_peserta', 'sumber']);
        });
    }
};
