using System.Collections.Generic;
using Doctic.Domain.ValueObjects;

namespace Doctic.Domain.Entities;

public class Patient
{
    public Guid Id { get; set; }
    public Guid TenantId { get; set; }
    public PatientNumber Number { get; set; } = null!;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public DateTime DateOfBirth { get; set; }
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public DateTime CreatedAt { get; set; }
}
