using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyPadala.API.Services;

namespace MyPadala.API.Controllers;

[Authorize]
[ApiController]
[Route("api/cards/{cardId}/[controller]")]
public class TransactionsController : ControllerBase
{
    private readonly ITransactionService _tx;
    public TransactionsController(ITransactionService tx) => _tx = tx;

    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public async Task<IActionResult> GetAll(int cardId) =>
        Ok(await _tx.GetByCardAsync(cardId, UserId));
}
