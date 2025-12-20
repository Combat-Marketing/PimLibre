<?php

namespace PimLibre\Bundle\Admin;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use PimLibre\Bundle\Admin\Providers\AdminFortifyServiceProvider;

class AdminServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->register(AdminFortifyServiceProvider::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->loadRoutes();
        $this->loadViews();
    }

    /**
     * Load admin routes.
     */
    protected function loadRoutes(): void
    {
        Route::middleware('web')
            ->prefix('admin')
            ->group(__DIR__.'/../routes/web.php');
    }

    /**
     * Load admin views.
     */
    protected function loadViews(): void
    {
        // Admin bundle uses Inertia, so we might need to tell Inertia where to find the pages.
        // However, Inertia usually looks in resources/js/Pages.
        // For bundles, we might need a custom strategy if we want to keep them in bundles/Admin/resources/js/Pages.
    }
}
