using Microsoft.EntityFrameworkCore;
using MyPadala.API.Data;
using MyPadala.API.DTOs;
using MyPadala.API.Models;

namespace MyPadala.API.Services;

public class PaymentService : IPaymentService
{
    private readonly AppDbContext _db;
    public PaymentService(AppDbContext db) => _db = db;

    public async Task<bool> SchedulePaymentAsync(int userId, PaymentRequest req)
    {
        var card = await _db.CreditCards
            .FirstOrDefaultAsync(c => c.Id == req.CreditCardId && c.UserId == userId);
        if (card == null) return false;

        _db.Payments.Add(new Payment
        {
            CreditCardId    = req.CreditCardId,
            Amount          = req.Amount,
            Method          = req.Method,
            ScheduledDate   = req.ScheduledDate,
            ConfirmationNumber = Guid.NewGuid().ToString("N")[..10].ToUpper()
        });
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<PaymentDto>> GetPaymentsAsync(int cardId, int userId)
    {
        var owned = await _db.CreditCards.AnyAsync(c => c.Id == cardId && c.UserId == userId);
        if (!owned) return Enumerable.Empty<PaymentDto>();

        return await _db.Payments
            .Where(p => p.CreditCardId == cardId)
            .OrderByDescending(p => p.ScheduledDate)
            .Select(p => new PaymentDto(p.Id, p.Amount, p.Method, p.Status,
                p.ScheduledDate, p.ProcessedDate, p.ConfirmationNumber))
            .ToListAsync();
    }
}
