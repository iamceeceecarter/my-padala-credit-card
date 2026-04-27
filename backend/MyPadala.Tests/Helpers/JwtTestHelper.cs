using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace MyPadala.Tests.Helpers;

public static class JwtTestHelper
{
    private const string Key      = "SuperSecretKey_ChangeMe_32chars!!";
    private const string Issuer   = "MyPadalaAPI";
    private const string Audience = "MyPadalaClient";

    public static string GenerateToken(int userId, string email, string role = "Member")
    {
        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Key));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, userId.ToString()),
            new Claim(ClaimTypes.Email,          email),
            new Claim(ClaimTypes.Role,           role)
        };

        var token = new JwtSecurityToken(
            issuer:             Issuer,
            audience:           Audience,
            claims:             claims,
            expires:            DateTime.UtcNow.AddHours(1),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public static IConfiguration BuildConfig() =>
        new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Key"]              = Key,
                ["Jwt:Issuer"]           = Issuer,
                ["Jwt:Audience"]         = Audience,
                ["Jwt:ExpiresInMinutes"] = "60"
            })
            .Build();
}
