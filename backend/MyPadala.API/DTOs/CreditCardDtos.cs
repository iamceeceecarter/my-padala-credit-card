namespace MyPadala.API.DTOs;

public record CreditCardDto(
    int Id, string CardNumber, string CardType,
    decimal CreditLimit, decimal AvailableBalance, decimal CurrentBalance,
    decimal MinimumPayment, decimal APR,
    DateTime StatementDate, DateTime PaymentDueDate, string Status);

public record PaymentRequest(int CreditCardId, decimal Amount, DateTime ScheduledDate, string Method);

public record TransactionDto(
    int Id, string MerchantName, string Category,
    decimal Amount, string Type, string Status, DateTime TransactionDate, string? Description);
