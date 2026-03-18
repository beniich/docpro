namespace Doctic.Domain.Entities;

public class Appointment
{
    public Guid Id { get; set; }
    public Guid TenantId { get; set; }
    public Guid PatientId { get; set; }
    public Patient Patient { get; set; } = null!;
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public string Status { get; set; } = "SCHEDULED"; // SCHEDULED, COMPLETED, CANCELED
    public string Notes { get; set; } = string.Empty;
}
