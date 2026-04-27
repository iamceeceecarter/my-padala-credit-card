using System.ComponentModel.DataAnnotations;

namespace MyPadala.API.Models;

public class User
{
    public int     Id            { get; set; }
    [Required, MaxLength(100)] public string FirstName { get; set; } = string.Empty;
    [Required, MaxLength(100)] public string LastName  { get; set; } = string.Empty;
    [Required, EmailAddress]   public string Email     { get; set; } = string.Empty;
    [Required]                 public string PasswordHash { get; set; } = string.Empty;
    public string? PhoneNumber   { get; set; }
    public string? Address       { get; set; }
    public string  Role          { get; set; } = "Member";
    public bool    IsActive      { get; set; } = true;
    public bool    MfaEnabled    { get; set; } = false;
    public DateTime CreatedAt    { get; set; } = DateTime.UtcNow;
    public ICollection<CreditCard> CreditCards { get; set; } = new List<CreditCard>();
}
