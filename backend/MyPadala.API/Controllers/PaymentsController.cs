using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyPadala.API.DTOs;
using MyPadala.API.Services;

namespace MyPadala.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly IPaymentService _pay;
    public PaymentsController(IPaymentService pay) => _pay = pay;

    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpPost]
    public async Task<IActionResult> Schedule([FromBody] PaymentRequest req)
    {
        var ok = await _pay.SchedulePaymentAsync(UserId, req);
        return ok ? Ok(new { message = "Payment scheduled." }) : BadRequest();
    }

    [HttpGet("card/{cardId}")]
    public async Task<IActionResult> GetByCard(int cardId) =>
        Ok(await _pay.GetPaymentsAsync(cardId, UserId));
}
