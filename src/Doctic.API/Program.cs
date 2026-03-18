using Microsoft.Extensions.DependencyInjection;
using Doctic.API.Middleware;
using Doctic.Infrastructure;
using Doctic.Application.Common.Behaviors;
using MediatR;
using Serilog;

var builder = WebApplication.CreateBuilder(args);

// Configuration Serilog
builder.Host.UseSerilog((context, configuration) =>
    configuration.ReadFrom.Configuration(context.Configuration));

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Injection des couches Clean Architecture
builder.Services.AddInfrastructure(builder.Configuration);

// Application DI (MediatR, FluentValidation)
builder.Services.AddMediatR(cfg => {
    cfg.RegisterServicesFromAssembly(typeof(ValidationBehavior<,>).Assembly);
    cfg.AddBehavior(typeof(IPipelineBehavior<,>), typeof(ValidationBehavior<,>));
    cfg.AddBehavior(typeof(IPipelineBehavior<,>), typeof(AuditBehavior<,>));
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseSerilogRequestLogging();
app.UseHttpsRedirection();
app.UseAuthorization();

// Middlewares personnalisés (Ordre important)
app.UseMiddleware<ExceptionMiddleware>();
app.UseMiddleware<TenantMiddleware>();
app.UseMiddleware<AuditMiddleware>();

app.MapControllers();
app.Run();
