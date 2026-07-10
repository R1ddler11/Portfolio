<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Certificate extends Model
{
    // Fillable menentukan field mana yang boleh diisi lewat form CRUD.
    protected $fillable = [
        'name',
        'issuer',
        'year',
        'description',
        'certificate_url',
        'image',
        'sort_order',
    ];

    protected function casts(): array
    {
        // Cast memastikan angka dari database dibaca sebagai integer di PHP.
        return [
            'year' => 'integer',
            'sort_order' => 'integer',
        ];
    }
}
