namespace MyPadala.API.Models;

public class Transaction
{
    public int     Id           { get; set; }
    public int     CreditCardId { get; set; }
    public CreditCard? CreditCard { get; set; }
    public string  MerchantName { get; set; } = string.Empty;
    public string  Category     { get; set; } = string.Empty;
    public decimal Amount       { get; set; }
    public string  Type         { get; set; } = "Purchase"; // Purchase|Refund|Fee|Interest
    public string  Status       { get; set; } = "Posted";   // Pending|Posted|Disputed
    public DateTime TransactionDate { get; set; } = DateTime.UtcNow;
    public string? Description  { get; set; }
}
