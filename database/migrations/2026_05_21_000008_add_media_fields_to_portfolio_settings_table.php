<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Kolom media ini menampung URL asset visual untuk hero dan lanyard.
        Schema::table('portfolio_settings', function (Blueprint $table) {
            $table->string('hero_preview_image')->nullable()->after('profile_image');
            $table->string('lanyard_card_model')->nullable()->after('hero_preview_image');
            $table->string('lanyard_band_texture')->nullable()->after('lanyard_card_model');
        });
    }

    public function down(): void
    {
        // Drop column saat rollback agar struktur tabel kembali seperti sebelumnya.
        Schema::table('portfolio_settings', function (Blueprint $table) {
            $table->dropColumn([
                'hero_preview_image',
                'lanyard_card_model',
                'lanyard_band_texture',
            ]);
        });
    }
};
