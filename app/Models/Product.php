<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    // Field ini sesuai form Products di dashboard admin.
    protected $fillable = [
        'name',
        'slug',
        'description',
        'status',
        'price',
        'image',
        'product_url',
        'action',
        'sort_order',
    ];

    protected function casts(): array
    {
        // Price dibuat decimal agar format angka harga tetap konsisten.
        return [
            'price' => 'decimal:2',
            'sort_order' => 'integer',
        ];
    }
}
