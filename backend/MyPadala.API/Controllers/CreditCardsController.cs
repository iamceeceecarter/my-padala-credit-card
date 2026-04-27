using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyPadala.API.Services;

namespace MyPadala.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class CreditCardsController : ControllerBase
{
    private readonly ICreditCardService _cards;
    public CreditCardsController(ICreditCardService cards) => _cards = cards;

    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await _cards.GetByUserAsync(UserId));

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var card = await _cards.GetByIdAsync(id, UserId);
        return card == null ? NotFound() : Ok(card);
    }

    [HttpPatch("{id}/freeze")]
    public async Task<IActionResult> Freeze(int id)
    {
        var ok = await _cards.FreezeCardAsync(id, UserId);
        return ok ? NoContent() : NotFound();
    }

    [HttpPatch("{id}/unfreeze")]
    public async Task<IActionResult> Unfreeze(int id)
    {
        var ok = await _cards.UnfreezeCardAsync(id, UserId);
        return ok ? NoContent() : NotFound();
    }
}
