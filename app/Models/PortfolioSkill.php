<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortfolioSkill extends Model
{
    // Skill dibuat CRUD agar About section bisa diubah tanpa edit React langsung.
    protected $fillable = [
        'name',
        'category',
        'level',
        'active',
        'sort_order',
    ];

    protected function casts(): array
    {
        // active dipakai untuk mengatur skill mana yang muncul di public site.
        return [
            'active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
