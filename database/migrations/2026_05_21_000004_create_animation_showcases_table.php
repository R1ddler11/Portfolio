<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Legacy table: migration tetap ada agar riwayat database tidak rusak saat migrate.
        Schema::create('animation_showcases', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('label')->nullable();
            $table->string('component_type')->nullable();
            $table->string('status')->default('Active');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        // Rollback menghapus tabel legacy animation showcase.
        Schema::dropIfExists('animation_showcases');
    }
};
