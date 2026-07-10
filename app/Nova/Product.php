<?php

namespace App\Nova;

use App\Models\Product as ProductModel;
use Laravel\Nova\Fields\Currency;
use Laravel\Nova\Fields\ID;
use Laravel\Nova\Fields\Image;
use Laravel\Nova\Fields\Number;
use Laravel\Nova\Fields\Select;
use Laravel\Nova\Fields\Slug;
use Laravel\Nova\Fields\Text;
use Laravel\Nova\Fields\Textarea;
use Laravel\Nova\Fields\URL;
use Laravel\Nova\Http\Requests\NovaRequest;

class Product extends Resource
{
    public static string $model = ProductModel::class;

    public static $title = 'name';

    public static $search = [
        'id',
        'name',
        'description',
        'status',
    ];

    public function fields(NovaRequest $request): array
    {
        // Product resource mengatur konten kartu produk dan gambar preview-nya.
        return [
            ID::make()->sortable(),
            Text::make('Name')->sortable()->rules('required', 'max:255'),
            Slug::make('Slug')->from('Name')->rules('required', 'max:255'),
            Textarea::make('Description')->alwaysShow()->rules('required'),
            Select::make('Status')->options([
                'coming-soon' => 'Coming Soon',
                'draft' => 'Draft',
                'in-progress' => 'In Progress',
                'planned' => 'Planned',
                'published' => 'Published',
            ])->displayUsingLabels(),
            Currency::make('Price')->currency('USD')->nullable(),
            Image::make('Image')->disk('public')->nullable(),
            URL::make('Product URL', 'product_url')->nullable(),
            Number::make('Sort Order')->sortable()->default(0),
        ];
    }
}
