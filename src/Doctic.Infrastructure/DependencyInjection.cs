using Doctic.Infrastructure.Services;
using Doctic.Application.Interfaces;
using Doctic.Infrastructure.Persistence;
using Doctic.Infrastructure.Persistence.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Doctic.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<DocticDbContext>(options =>
            options.UseNpgsql(
                configuration.GetConnectionString("DefaultConnection"),
                b => b.MigrationsAssembly(typeof(DocticDbContext).Assembly.FullName)));

        services.AddScoped<IPatientRepository, PatientRepository>();
        services.AddScoped<IStripeService, StripeService>();
        services.AddHttpClient<IAiService, AiService>();
        
        // Configuration Stripe, Redis, Email, AI etc
        
        return services;
    }
}
