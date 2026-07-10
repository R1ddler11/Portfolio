<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tabel ini menyimpan konten global portfolio yang hanya perlu satu record utama.
        Schema::create('portfolio_settings', function (Blueprint $table) {
            $table->id();
            $table->string('name')->default('Alfarez');
            $table->string('tagline')->nullable();
            $table->string('hero_label')->nullable();
            $table->text('hero_intro')->nullable();
            $table->text('hero_summary')->nullable();
            $table->text('bio')->nullable();
            $table->string('email')->nullable();
            $table->json('social_links')->nullable();
            $table->string('profile_image')->nullable();
            $table->string('footer_headline')->nullable();
            $table->text('footer_copy')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        // Rollback akan menghapus tabel setting jika migration dibatalkan.
        Schema::dropIfExists('portfolio_settings');
    }
};
