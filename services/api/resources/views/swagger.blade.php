<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>SwasthoLink API documentation</title>
    <link rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.36.0/swagger-ui.css"
          integrity="sha384-z/AtSaOHGn5MJ5auAHXUypohywlIWLBZo1jeGmhdpVIbCnFhxAH92cwdV41oyINc"
          crossorigin="anonymous">
</head>
<body>
    @isset($referenceService)
        <nav aria-label="API references">
            <a href="{{ route('docs.admin.swagger', ['service' => 'laravel'], false) }}"
               @if ($referenceService === 'laravel') aria-current="page" @endif>Laravel</a>
            <a href="{{ route('docs.admin.swagger', ['service' => 'ai'], false) }}"
               @if ($referenceService === 'ai') aria-current="page" @endif>FastAPI</a>
        </nav>
    @endisset
    <div id="swagger-ui"
         data-spec-url="{{ route($specRoute, $specParameters ?? [], false) }}"
         data-allow-requests="{{ $allowRequests ? 'true' : 'false' }}"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.36.0/swagger-ui-bundle.js"
            integrity="sha384-fUpRgC19yPykTqzdrUbdAg8NTiu16NEKf9U12J+IJWCg8/1mEI8f2+PEIz60Wyd+"
            crossorigin="anonymous"></script>
    <script>
        const swagger = document.getElementById('swagger-ui');
        const allowRequests = swagger.dataset.allowRequests === 'true';
        SwaggerUIBundle({
            dom_id: '#swagger-ui',
            url: swagger.dataset.specUrl,
            docExpansion: 'none',
            filter: true,
            deepLinking: true,
            supportedSubmitMethods: allowRequests ? ['get'] : [],
            plugins: allowRequests ? [] : [() => ({
                wrapComponents: {
                    authorizeBtn: () => () => null,
                    authorizeOperationBtn: () => () => null,
                },
            })],
            validatorUrl: null,
        });
    </script>
</body>
</html>
