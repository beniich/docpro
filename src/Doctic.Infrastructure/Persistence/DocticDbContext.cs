using Doctic.Domain.Entities;
using Doctic.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Doctic.Infrastructure.Persistence;

public class DocticDbContext : DbContext
{
    public DocticDbContext(DbContextOptions<DocticDbContext> options) : base(options)
    {
    }

    public DbSet<Tenant> Tenants => Set<Tenant>();
    public DbSet<Subscription> Subscriptions => Set<Subscription>();
    public DbSet<Patient> Patients => Set<Patient>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<Invoice> Invoices => Set<Invoice>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configuration minimale
        modelBuilder.Entity<Patient>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.OwnsOne(e => e.Number, number =>
            {
                number.Property(n => n.Value).HasColumnName("PatientNumber");
            });
        });

        modelBuilder.Entity<Invoice>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.OwnsOne(e => e.Amount, money =>
            {
                money.Property(m => m.Amount).HasColumnName("Amount");
                money.Property(m => m.Currency).HasColumnName("Currency");
            });
        });
    }
}
