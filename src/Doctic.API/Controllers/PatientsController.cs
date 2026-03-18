using Microsoft.AspNetCore.Mvc;
using MediatR;
using Doctic.Application.Patients.Commands;
using Doctic.Application.Patients.Queries;

namespace Doctic.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class PatientsController : ControllerBase
{
    private readonly IMediator _mediator;

    public PatientsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] GetPatientsQuery query)
    {
        var result = await _mediator.Send(query);
        // Skeleton result mapping
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePatientCommand command)
    {
        var result = await _mediator.Send(command);
        return CreatedAtAction(nameof(Get), new { id = result }, result);
    }
}
