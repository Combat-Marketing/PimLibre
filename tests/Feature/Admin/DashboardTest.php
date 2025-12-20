<?php

use App\Models\User;

it('renders the admin login page', function () {
    $response = $this->get(route('login'));

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page->component('Admin/Auth/Login'));
});

it('redirects to login when accessing admin dashboard unauthenticated', function () {
    $response = $this->get(route('admin.dashboard'));

    $response->assertRedirect('/admin/login');
});

it('renders the admin dashboard for authenticated users', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('admin.dashboard'));

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page->component('Admin/Dashboard'));
});
