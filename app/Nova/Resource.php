<?php

namespace App\Nova;

use Laravel\Nova\Http\Requests\NovaRequest;
use Laravel\Nova\Resource as NovaResource;

abstract class Resource extends NovaResource
{
    public static $clickAction = 'edit';

    public function fields(NovaRequest $request): array
    {
        return [];
    }
}
