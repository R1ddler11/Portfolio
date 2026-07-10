<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Back card image memberi opsi gambar belakang untuk kartu lanyard.
        Schema::table('portfolio_settings', function (Blueprint $table) {
            $table->string('lanyard_card_back_image')->nullable()->after('lanyard_card_image');
        });
    }

    public function down(): void
    {
        // Rollback menghapus kolom gambar belakang kartu.
        Schema::table('portfolio_settings', function (Blueprint $table) {
            $table->dropColumn('lanyard_card_back_image');
        });
    }
};
