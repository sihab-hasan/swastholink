<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Platform\Authorization\Models\Role;
use App\Modules\Platform\Identity\Models\User;
use Database\Seeders\RoleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

final class AdminApiReferenceTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_and_non_admin_cannot_fetch_either_reference_or_schema(): void
    {
        $this->seed(RoleSeeder::class);
        $reviewer = User::factory()->create();
        $reviewer->roles()->attach(Role::where('code', 'platform_reviewer')->firstOrFail());
        foreach (['laravel', 'ai'] as $service) {
            $path = '/api/docs/admin/'.$service;
            $this->get($path)->assertUnauthorized();
            $this->getJson($path.'/openapi.json')->assertUnauthorized();
        }

        $this->actingAs($reviewer, 'web');
        foreach (['laravel', 'ai'] as $service) {
            $path = '/api/docs/admin/'.$service;
            $this->get($path)->assertForbidden();
            $this->getJson($path.'/openapi.json')->assertForbidden();
        }
    }

    public function test_verified_platform_admin_can_browse_all_registered_laravel_operations_and_the_ai_snapshot(): void
    {
        $this->seed(RoleSeeder::class);
        $admin = User::factory()->create();
        $role = Role::where('code', 'platform_admin')->firstOrFail();
        $admin->roles()->attach($role);
        $this->actingAs($admin, 'web');

        foreach (['laravel', 'ai'] as $service) {
            $this->get('/api/docs/admin/'.$service)
                ->assertOk()
                ->assertHeader('Cache-Control', 'no-store, private')
                ->assertSee('data-spec-url="/api/docs/admin/'.$service.'/openapi.json"', false)
                ->assertSee('data-allow-requests="false"', false);
        }

        $laravel = $this->getJson('/api/docs/admin/laravel/openapi.json')
            ->assertOk()->assertHeader('Cache-Control', 'no-store, private')
            ->assertJsonPath('x-release-blocked', true)->json('paths');

        $expected = [];
        foreach (Route::getRoutes() as $route) {
            $uri = $route->uri();
            if (str_starts_with($uri, 'api/') || in_array($uri, ['/', 'ready', 'up'], true)) {
                $path = '/'.ltrim($uri, '/');
                $expected[$path] = array_unique(array_merge($expected[$path] ?? [], $route->methods()));
            }
        }
        $this->assertEqualsCanonicalizing(array_keys($expected), array_keys($laravel));
        foreach ($expected as $path => $methods) {
            $methods = in_array('GET', $methods, true) ? array_diff($methods, ['HEAD']) : $methods;
            $this->assertEqualsCanonicalizing(array_values(array_map(strtolower(...), $methods)), array_keys($laravel[$path]), $path);
        }

        $ai = $this->getJson('/api/docs/admin/ai/openapi.json')
            ->assertOk()->assertHeader('Cache-Control', 'no-store, private')->json();
        $snapshot = json_decode(file_get_contents(dirname(base_path(), 2).'/services/ai/openapi.json'), true, flags: JSON_THROW_ON_ERROR);
        $this->assertSame($snapshot['paths'], $ai['paths']);
        $this->assertArrayHasKey('HTTPBearer', $ai['components']['securitySchemes']);
        $this->assertStringContainsString('synthetic mode', $ai['info']['description']);

        $admin->roles()->detach($role);
        $this->getJson('/api/docs/admin/laravel/openapi.json')->assertForbidden();
        $this->getJson('/api/docs/admin/ai/openapi.json')->assertForbidden();
    }
}
