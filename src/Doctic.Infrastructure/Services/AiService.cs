using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;

namespace Doctic.Infrastructure.Services;

public interface IAiService
{
    Task<string> AnalyzeSymptomAsync(string symptomDescription);
}

public class AiService : IAiService
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey = "anthropic-key-here";

    public AiService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<string> AnalyzeSymptomAsync(string symptomDescription)
    {
        // Simulation d'appel Anthropic via HttpClient
        // Dans un vrai projet, utilisez un SDK ou structurez le JSON Claude API
        await Task.Delay(500); // Simulate network
        return $"Analyse IA pour: '{symptomDescription}'. Recommandation: Suivi clinique suggéré.";
    }
}
