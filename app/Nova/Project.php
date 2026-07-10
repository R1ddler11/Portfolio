<?php

namespace App\Nova;

use App\Models\Project as ProjectModel;
use Laravel\Nova\Fields\Boolean;
use Laravel\Nova\Fields\ID;
use Laravel\Nova\Fields\Image;
use Laravel\Nova\Fields\Number;
use Laravel\Nova\Fields\Select;
use Laravel\Nova\Fields\Slug;
use Laravel\Nova\Fields\Text;
use Laravel\Nova\Fields\Textarea;
use Laravel\Nova\Fields\URL;
use Laravel\Nova\Http\Requests\NovaRequest;

class Project extends Resource
{
    public static string $model = ProjectModel::class;

    public static $title = 'title';

    public static $search = [
        'id',
        'title',
        'description',
        'status',
    ];

    public function fields(NovaRequest $request): array
    {
        // Project resource mengatur kartu project, detail dialog, stack, dan link.
        return [
            ID::make()->sortable(),
            Text::make('Title')->sortable()->rules('required', 'max:255'),
            Slug::make('Slug')->from('Title')->rules('required', 'max:255'),
            Textarea::make('Description')->alwaysShow()->rules('required'),
            Text::make('Tech Stack', 'tech_stack')
                ->help('Store as JSON or comma-separated values until a custom field is added.'),
            Image::make('Image')->disk('public')->nullable(),
            URL::make('Demo URL', 'demo_url')->nullable(),
            URL::make('GitHub URL', 'github_url')->nullable(),
            Select::make('Status')->options([
                'draft' => 'Draft',
                'published' => 'Published',
                'archived' => 'Archived',
            ])->displayUsingLabels(),
            Boolean::make('Featured'),
            Number::make('Sort Order')->sortable()->default(0),
        ];
    }
}
