<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\PortfolioContent;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioDashboardController extends Controller
{
    public function __invoke(): Response
    {
        // Dashboard admin menerima payload khusus admin, termasuk item mentah untuk form CRUD.
        return Inertia::render('dashboard', [
            'content' => PortfolioContent::adminPayload(),
        ]);
    }
}
