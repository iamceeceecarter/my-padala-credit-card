using Microsoft.EntityFrameworkCore;
using MyPadala.API.Data;
using MyPadala.API.DTOs;

namespace MyPadala.API.Services;

public class TransactionService : ITransactionService
{
    private readonly AppDbContext _db;
    public TransactionService(AppDbContext db) => _db = db;

    public async Task<IEnumerable<TransactionDto>> GetByCardAsync(int cardId, int userId)
    {
        var owned = await _db.CreditCards.AnyAsync(c => c.Id == cardId && c.UserId == userId);
        if (!owned) return Enumerable.Empty<TransactionDto>();

        return await _db.Transactions
            .Where(t => t.CreditCardId == cardId)
            .OrderByDescending(t => t.TransactionDate)
            .Select(t => new TransactionDto(t.Id, t.MerchantName, t.Category,
                t.Amount, t.Type, t.Status, t.TransactionDate, t.Description))
            .ToListAsync();
    }
}
