<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StoryPanel extends Model
{
    // StoryPanel adalah teks penghubung antar section di public portfolio.
    protected $fillable = [
        'eyebrow',
        'title',
        'text',
        'note',
        'align',
        'tone',
        'active',
        'sort_order',
    ];

    protected function casts(): array
    {
        // active memungkinkan panel disembunyikan tanpa menghapus data.
        return [
            'active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
