namespace MyPadala.API.DTOs;

public record RegisterRequest(
    string FirstName, string LastName,
    string Email, string Password,
    string? PhoneNumber, string? Address);

public record LoginRequest(string Email, string Password);

public record AuthResponse(string Token, string Email, string Role, string FullName);
