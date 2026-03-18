namespace Doctic.Domain.Entities;

public class Tenant
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Domain { get; set; } = string.Empty;
    public Subscription? Subscription { get; set; }
    public DateTime CreatedAt { get; set; }
}
