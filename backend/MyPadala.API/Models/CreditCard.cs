using System.ComponentModel.DataAnnotations;

namespace MyPadala.API.Models;

public class CreditCard
{
    public int    Id             { get; set; }
    public int    UserId         { get; set; }
    public User?  User           { get; set; }
    [Required] public string CardNumber    { get; set; } = string.Empty; // masked
    [Required] public string CardType      { get; set; } = "Visa";       // Visa | Mastercard
    public decimal CreditLimit   { get; set; }
    public decimal AvailableBalance { get; set; }
    public decimal CurrentBalance   { get; set; }
    public decimal MinimumPayment   { get; set; }
    public decimal APR              { get; set; }  // Annual Percentage Rate (Reg Z)
    public DateTime StatementDate   { get; set; }
    public DateTime PaymentDueDate  { get; set; }
    public string  Status           { get; set; } = "Active"; // Active|Frozen|Closed
    public DateTime CreatedAt       { get; set; } = DateTime.UtcNow;
    public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    public ICollection<Payment>     Payments     { get; set; } = new List<Payment>();
}
