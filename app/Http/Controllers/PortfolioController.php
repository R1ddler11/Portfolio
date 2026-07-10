<?php

namespace App\Http\Controllers;

use App\Support\PortfolioContent;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function __invoke(): Response
    {
        // Inertia mengirim data portfolio ke halaman React tanpa membuat API route terpisah.
        return Inertia::render('welcome', [
            'portfolioContent' => PortfolioContent::publicPayload(),
        ]);
    }
}
