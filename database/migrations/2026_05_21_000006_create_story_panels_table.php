<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Story panels adalah narasi penghubung antar section portfolio.
        Schema::create('story_panels', function (Blueprint $table) {
            $table->id();
            $table->string('eyebrow')->nullable();
            $table->string('title');
            $table->text('text');
            $table->text('note')->nullable();
            $table->string('align')->nullable();
            $table->string('tone')->nullable();
            $table->boolean('active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        // Rollback menghapus tabel story panel.
        Schema::dropIfExists('story_panels');
    }
};
