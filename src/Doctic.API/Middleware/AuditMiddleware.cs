using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using System.Security.Claims;

namespace Doctic.API.Middleware;

public class AuditMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<AuditMiddleware> _logger;

    public AuditMiddleware(RequestDelegate next, ILogger<AuditMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var correlationId = Guid.NewGuid().ToString();
        var userId = context.User?.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "Anonymous";
        var tenantId = context.Items["TenantId"]?.ToString() ?? "Unknown";

        _logger.LogInformation(
            "Audit RGPD - Début de requête {CorrelationId} | User: {UserId} | Tenant: {TenantId} | Path: {Path} | Method: {Method}",
            correlationId, userId, tenantId, context.Request.Path, context.Request.Method);

        await _next(context);

        _logger.LogInformation(
            "Audit RGPD - Fin de requête {CorrelationId} | Status: {StatusCode}",
            correlationId, context.Response.StatusCode);
    }
}
