using MediatR;
using System.Collections.Generic;
using Doctic.Domain.Entities;

namespace Doctic.Application.Patients.Queries;

public record GetPatientsQuery(
    string? SearchTerm,
    int PageNumber = 1,
    int PageSize = 10) : IRequest<IEnumerable<Patient>>;
