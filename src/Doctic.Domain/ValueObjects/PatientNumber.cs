namespace Doctic.Domain.ValueObjects;

public record PatientNumber
{
    public string Value { get; init; }

    private PatientNumber(string value)
    {
        Value = value;
    }

    public static PatientNumber Create(string value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            throw new ArgumentException("Patient number cannot be empty.");
        }
        
        return new PatientNumber(value);
    }

    public override string ToString() => Value;
}
