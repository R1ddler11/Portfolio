<?php

namespace App\Nova;

use App\Models\PortfolioSetting as PortfolioSettingModel;
use Laravel\Nova\Fields\ID;
use Laravel\Nova\Fields\Image;
use Laravel\Nova\Fields\KeyValue;
use Laravel\Nova\Fields\Text;
use Laravel\Nova\Fields\Textarea;
use Laravel\Nova\Http\Requests\NovaRequest;

class PortfolioSetting extends Resource
{
    public static string $model = PortfolioSettingModel::class;

    public static $title = 'name';

    public static $search = [
        'id',
        'name',
        'tagline',
        'email',
    ];

    public function fields(NovaRequest $request): array
    {
        // Nova resource ini adalah versi admin untuk identitas utama portfolio.
        return [
            ID::make()->sortable(),
            Text::make('Name')->rules('required', 'max:255'),
            Text::make('Tagline')->nullable(),
            Textarea::make('Bio')->alwaysShow()->nullable(),
            Text::make('Email')->rules('nullable', 'email'),
            KeyValue::make('Social Links')->nullable(),
            Image::make('Profile Image')->disk('public')->nullable(),
        ];
    }
}
