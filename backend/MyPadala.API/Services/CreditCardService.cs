using Microsoft.EntityFrameworkCore;
using MyPadala.API.Data;
using MyPadala.API.DTOs;

namespace MyPadala.API.Services;

public class CreditCardService : ICreditCardService
{
    private readonly AppDbContext _db;
    public CreditCardService(AppDbContext db) => _db = db;

    public async Task<IEnumerable<CreditCardDto>> GetByUserAsync(int userId) =>
        await _db.CreditCards
            .Where(c => c.UserId == userId)
            .Select(c => ToDto(c))
            .ToListAsync();

    public async Task<CreditCardDto?> GetByIdAsync(int cardId, int userId)
    {
        var c = await _db.CreditCards.FirstOrDefaultAsync(c => c.Id == cardId && c.UserId == userId);
        return c == null ? null : ToDto(c);
    }

    public async Task<bool> FreezeCardAsync(int cardId, int userId)
    {
        var c = await _db.CreditCards.FirstOrDefaultAsync(c => c.Id == cardId && c.UserId == userId);
        if (c == null) return false;
        c.Status = "Frozen"; await _db.SaveChangesAsync(); return true;
    }

    public async Task<bool> UnfreezeCardAsync(int cardId, int userId)
    {
        var c = await _db.CreditCards.FirstOrDefaultAsync(c => c.Id == cardId && c.UserId == userId);
        if (c == null) return false;
        c.Status = "Active"; await _db.SaveChangesAsync(); return true;
    }

    private static CreditCardDto ToDto(Models.CreditCard c) => new(
        c.Id, MaskCard(c.CardNumber), c.CardType,
        c.CreditLimit, c.AvailableBalance, c.CurrentBalance,
        c.MinimumPayment, c.APR,
        c.StatementDate, c.PaymentDueDate, c.Status);

    private static string MaskCard(string n) =>
        n.Length >= 4 ? $"**** **** **** {n[^4..]}" : "****";
}
