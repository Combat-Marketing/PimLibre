<?php

namespace PimLibre\Bundle\Admin\Http\Controllers;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Render the admin dashboard.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard');
    }
}
