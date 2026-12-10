if (typeof SwaggerUIBundle === 'function') {
  SwaggerUIBundle({
    url: './openapi.json',
    dom_id: '#swagger-ui',
    deepLinking: true,
    displayRequestDuration: true,
    docExpansion: 'list',
    validatorUrl: null
  });
} else {
  document.getElementById('swagger-loading').textContent =
    'Swagger UI could not load. Use the OpenAPI or Postman download in the header.';
}
