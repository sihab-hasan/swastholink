<?php

declare(strict_types=1);

namespace App\Modules\Platform\Authorization\Controllers;

use App\Modules\Platform\Identity\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Route;

final class ApiReferenceController
{
    public function show(Request $request, string $service): Response
    {
        $this->requirePlatformAdministrator($request);

        return response()->view('swagger', [
            'specRoute' => 'docs.admin.openapi',
            'specParameters' => ['service' => $service],
            'allowRequests' => false,
            'referenceService' => $service,
        ]);
    }

    public function schema(Request $request, string $service): JsonResponse
    {
        $this->requirePlatformAdministrator($request);

        if ($service === 'ai') {
            $schema = $this->readSchema('ai.json', 'services/ai/openapi.json');
            $schema['info']['description'] = 'Private service reference. Processing operations require local or testing synthetic mode. Hosted disabled mode serves health probes only.';

            return response()->json($schema);
        }

        return response()->json($this->laravelSchema());
    }

    private function requirePlatformAdministrator(Request $request): void
    {
        $user = $request->user();
        abort_unless($user instanceof User && $user->hasVerifiedEmail() && $user->roles()
            ->where('roles.scope', 'platform')->where('roles.code', 'platform_admin')->exists(), 403);
    }

    /** @return array<string, mixed> */
    private function laravelSchema(): array
    {
        $schema = $this->readSchema('laravel.json', 'docs/api/openapi/business.inventory.openapi.json');
        $public = $this->decodeSchema(resource_path('public.openapi.json'));
        $schema['info']['title'] = 'SwasthoLink Laravel API reference';
        $schema['info']['description'] = 'Registered API routes. Inventory descriptions and placeholder operations require contract review before use.';
        $schema['components'] = array_replace_recursive($public['components'], $schema['components'] ?? []);
        $inventory = $schema['paths'];
        $schema['paths'] = [];

        foreach (Route::getRoutes() as $route) {
            $uri = $route->uri();
            if (! str_starts_with($uri, 'api/') && ! in_array($uri, ['/', 'ready', 'up'], true)) {
                continue;
            }

            $path = '/'.ltrim($uri, '/');
            $methods = $route->methods();
            $group = str_starts_with($uri, 'api/')
                ? str($uri)->replaceMatches('#^api/(?:v1/)?#', '')->before('/')->replace('-', ' ')->title()->value()
                : 'Service status';
            foreach ($methods as $method) {
                if ($method === 'HEAD' && in_array('GET', $methods, true)) {
                    continue;
                }

                $verb = strtolower($method);
                $operation = $public['paths'][$path][$verb] ?? $inventory[$path][$verb] ?? [
                    'summary' => $method.' '.$path,
                    'description' => 'Registered route. Request and response schemas require contract review.',
                    'x-contract-status' => 'unapproved',
                    'responses' => ['default' => ['description' => 'Response contract pending review.']],
                    'parameters' => array_map(static fn (string $name): array => [
                        'name' => $name,
                        'in' => 'path',
                        'required' => true,
                        'schema' => ['type' => 'string'],
                    ], $route->parameterNames()),
                ];
                $operation['tags'] ??= [$group];
                $schema['paths'][$path][$verb] = $operation;
            }
        }

        ksort($schema['paths']);

        return $schema;
    }

    /** @return array<string, mixed> */
    private function readSchema(string $packagedName, string $repositoryPath): array
    {
        $file = resource_path('api-reference/'.$packagedName);
        if (! is_file($file)) {
            $file = dirname(base_path(), 2).'/'.$repositoryPath;
        }

        return $this->decodeSchema($file);
    }

    /** @return array<string, mixed> */
    private function decodeSchema(string $file): array
    {
        abort_unless(is_readable($file), 404);
        $contents = file_get_contents($file);
        abort_if($contents === false, 404);

        return json_decode($contents, true, flags: JSON_THROW_ON_ERROR);
    }
}
