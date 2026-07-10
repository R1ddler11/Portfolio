<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    // Project punya data utama kartu, dialog detail, image, dan link.
    protected $fillable = [
        'title',
        'slug',
        'category',
        'description',
        'details',
        'tech_stack',
        'image',
        'demo_url',
        'github_url',
        'status',
        'featured',
        'sort_order',
    ];

    protected function casts(): array
    {
        // tech_stack disimpan JSON array agar React bisa map menjadi badge.
        return [
            'tech_stack' => 'array',
            'featured' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
