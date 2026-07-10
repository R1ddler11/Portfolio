<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Front card image dipisah agar gambar lanyard bisa diganti dari admin.
        Schema::table('portfolio_settings', function (Blueprint $table) {
            $table->string('lanyard_card_image')->nullable()->after('lanyard_card_model');
        });
    }

    public function down(): void
    {
        // Rollback menghapus kolom tambahan front card image.
        Schema::table('portfolio_settings', function (Blueprint $table) {
            $table->dropColumn('lanyard_card_image');
        });
    }
};
