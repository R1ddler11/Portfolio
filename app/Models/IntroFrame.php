<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IntroFrame extends Model
{
    // Field intro bisa diisi dari seeder/admin jika intro dipakai lagi nanti.
    protected $fillable = [
        'kicker',
        'title',
        'body',
        'active',
        'sort_order',
    ];

    protected function casts(): array
    {
        // active menjadi boolean supaya mudah dipakai untuk filter tampil/sembunyi.
        return [
            'active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
