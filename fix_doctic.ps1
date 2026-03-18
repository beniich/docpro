$ErrorActionPreference = "Stop"
Set-Location "C:\Users\pc gold\.gemini\antigravity\scratch\Doctic"

Write-Host "Correction des versions et ajout des packages manquants..."
dotnet add src/Doctic.Infrastructure/Doctic.Infrastructure.csproj package Microsoft.Extensions.Http
dotnet add src/Doctic.Infrastructure/Doctic.Infrastructure.csproj package Microsoft.Extensions.Configuration.Abstractions

Write-Host "Correction des namespaces et usings..."

# 1. Doctic.Infrastructure/DependencyInjection.cs
$path = "src/Doctic.Infrastructure/DependencyInjection.cs"
$content = Get-Content $path
if ($content -notmatch "using Doctic.Infrastructure.Services;") {
    $content = @("using Doctic.Infrastructure.Services;") + $content
    $content | Set-Content $path
}

# 2. Doctic.API/Program.cs - Vérifier usings
$path = "src/Doctic.API/Program.cs"
$content = Get-Content $path
if ($content -notmatch "using Microsoft.Extensions.DependencyInjection;") {
    $content = @("using Microsoft.Extensions.DependencyInjection;") + $content
    $content | Set-Content $path
}

# 3. StripeService.cs - Ajouter usings Collections
$path = "src/Doctic.Infrastructure/Services/StripeService.cs"
$content = Get-Content $path
if ($content -notmatch "using System.Collections.Generic;") {
    $content = @("using System.Collections.Generic;") + $content
    $content | Set-Content $path
}

# 4. DocticDbContext.cs - Ajouter usings Domain.Entities
$path = "src/Doctic.Infrastructure/Persistence/DocticDbContext.cs"
$content = Get-Content $path
if ($content -notmatch "using Doctic.Domain.Entities;") {
    $content = @("using Doctic.Domain.Entities;") + $content
    $content | Set-Content $path
}

Write-Host "Lancement d'une compilation complète..."
dotnet build
