<?php

namespace App\Nova;

use App\Models\Certificate as CertificateModel;
use Laravel\Nova\Fields\ID;
use Laravel\Nova\Fields\Image;
use Laravel\Nova\Fields\Number;
use Laravel\Nova\Fields\Text;
use Laravel\Nova\Http\Requests\NovaRequest;

class Certificate extends Resource
{
    public static string $model = CertificateModel::class;

    public static $title = 'name';

    public static $search = [
        'id',
        'name',
        'issuer',
        'year',
    ];

    public function fields(NovaRequest $request): array
    {
        // Fields ini menentukan input apa saja yang muncul saat certificate diedit di Nova.
        return [
            ID::make()->sortable(),
            Text::make('Name')->sortable()->rules('required', 'max:255'),
            Text::make('Issuer')->sortable()->rules('required', 'max:255'),
            Number::make('Year')->min(2000)->max(2100)->rules('required'),
            Image::make('Image')->disk('public')->nullable(),
            Number::make('Sort Order')->sortable()->default(0),
        ];
    }
}
