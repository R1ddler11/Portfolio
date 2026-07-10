<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortfolioSetting extends Model
{
    // PortfolioSetting menyimpan konten global yang tidak berbentuk list/card.
    protected $fillable = [
        'name',
        'tagline',
        'hero_label',
        'hero_intro',
        'hero_summary',
        'bio',
        'email',
        'social_links',
        'profile_image',
        'hero_preview_image',
        'lanyard_card_model',
        'lanyard_card_image',
        'lanyard_card_back_image',
        'lanyard_band_texture',
        'footer_headline',
        'footer_copy',
    ];

    protected function casts(): array
    {
        // Social links disimpan JSON, tapi otomatis dibaca sebagai array PHP.
        return [
            'social_links' => 'array',
        ];
    }
}
