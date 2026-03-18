using Doctic.Domain.ValueObjects;

namespace Doctic.Domain.Entities;

public class Invoice
{
    public Guid Id { get; set; }
    public Guid TenantId { get; set; }
    public Guid PatientId { get; set; }
    public Patient Patient { get; set; } = null!;
    public Money Amount { get; set; } = null!;
    public DateTime IssueDate { get; set; }
    public string Status { get; set; } = "UNPAID"; // UNPAID, PAID, CANCELLED
}
