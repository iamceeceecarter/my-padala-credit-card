using MyPadala.API.DTOs;
namespace MyPadala.API.Services;
public interface IPaymentService
{
    Task<bool> SchedulePaymentAsync(int userId, PaymentRequest req);
    Task<IEnumerable<PaymentDto>> GetPaymentsAsync(int cardId, int userId);
}
public record PaymentDto(int Id, decimal Amount, string Method, string Status,
    DateTime ScheduledDate, DateTime? ProcessedDate, string? ConfirmationNumber);
