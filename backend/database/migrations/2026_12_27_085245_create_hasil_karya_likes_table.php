<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hasil_karya_likes', function (Blueprint $table) {
            $table->id();

            $table->foreignId('hasil_karya_id')
                ->constrained('hasil_karya')
                ->cascadeOnDelete();

            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            $table->timestamps();

            $table->unique(['hasil_karya_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hasil_karya_likes');
    }
};