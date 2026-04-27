namespace MyPadala.API.Models;

public class Payment
{
    public int     Id           { get; set; }
    public int     CreditCardId { get; set; }
    public CreditCard? CreditCard { get; set; }
    public decimal Amount       { get; set; }
    public string  Method       { get; set; } = "ACH"; // ACH|Check|Online
    public string  Status       { get; set; } = "Scheduled"; // Scheduled|Processed|Failed
    public DateTime ScheduledDate { get; set; }
    public DateTime? ProcessedDate { get; set; }
    public string? ConfirmationNumber { get; set; }
}
