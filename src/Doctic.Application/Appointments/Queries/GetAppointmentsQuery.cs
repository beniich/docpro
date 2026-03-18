using MediatR;
using System.Collections.Generic;
using Doctic.Domain.Entities;

namespace Doctic.Application.Appointments.Queries;

public record GetAppointmentsQuery(
    Guid? PatientId,
    DateTime? StartDate,
    DateTime? EndDate) : IRequest<IEnumerable<Appointment>>;
