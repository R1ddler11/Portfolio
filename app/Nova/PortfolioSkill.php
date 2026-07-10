<?php

namespace App\Nova;

use App\Models\PortfolioSkill as PortfolioSkillModel;
use Laravel\Nova\Fields\Boolean;
use Laravel\Nova\Fields\ID;
use Laravel\Nova\Fields\Number;
use Laravel\Nova\Fields\Select;
use Laravel\Nova\Fields\Text;
use Laravel\Nova\Http\Requests\NovaRequest;

class PortfolioSkill extends Resource
{
    public static string $model = PortfolioSkillModel::class;

    public static $title = 'name';

    public static $search = [
        'id',
        'name',
        'category',
        'level',
    ];

    public function fields(NovaRequest $request): array
    {
        // Field Nova ini mengikuti data skill yang tampil sebagai chip di About section.
        return [
            ID::make()->sortable(),
            Text::make('Name')->sortable()->rules('required', 'max:255'),
            Text::make('Category')->nullable()->sortable(),
            Select::make('Level')->options([
                'Learning' => 'Learning',
                'Comfortable' => 'Comfortable',
                'Practicing' => 'Practicing',
                'Exploring' => 'Exploring',
            ])->nullable()->displayUsingLabels(),
            Boolean::make('Active')->default(true),
            Number::make('Sort Order')->sortable()->default(0),
        ];
    }
}
