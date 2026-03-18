namespace Doctic.Domain.Entities;

public class Subscription
{
    public Guid Id { get; set; }
    public Guid TenantId { get; set; }
    public string StripeCustomerId { get; set; } = string.Empty;
    public string StripeSubscriptionId { get; set; } = string.Empty;
    public string PlanName { get; set; } = string.Empty; // Starter, Pro, Clinique
    public string Status { get; set; } = "INACTIVE"; // ACTIVE, INACTIVE, CANCELED
    public DateTime? CurrentPeriodEnd { get; set; }
}
