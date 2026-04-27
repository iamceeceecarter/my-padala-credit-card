using FluentAssertions;
using MyPadala.API.DTOs;
using MyPadala.API.Services;
using MyPadala.Tests.Helpers;
using Xunit;

namespace MyPadala.Tests.Services;

public class AuthServiceTests
{
    // ── Register ──────────────────────────────────────────────────────────────

    [Fact]
    public async Task Register_WithNewEmail_ReturnsAuthResponse()
    {
        // Arrange
        using var ctx     = TestDbContextFactory.Create();
        var cfg           = JwtTestHelper.BuildConfig();
        var sut           = new AuthService(ctx, cfg);
        var request       = new RegisterRequest("John", "Doe", "john@test.com",
                                                "Password1!", "555-1234", "123 Main St");

        // Act
        var result = await sut.RegisterAsync(request);

        // Assert
        result.Should().NotBeNull();
        result!.Email.Should().Be("john@test.com");
        result.FullName.Should().Be("John Doe");
        result.Role.Should().Be("Member");
        result.Token.Should().NotBeNullOrWhiteSpace();
    }

    [Fact]
    public async Task Register_WithDuplicateEmail_ReturnsNull()
    {
        // Arrange — seed already has cecilia@test.com
        using var ctx = TestDbContextFactory.Create();
        var cfg       = JwtTestHelper.BuildConfig();
        var sut       = new AuthService(ctx, cfg);
        var request   = new RegisterRequest("Cecilia", "Carter", "cecilia@test.com",
                                            "Password1!", null, null);

        // Act
        var result = await sut.RegisterAsync(request);

        // Assert
        result.Should().BeNull("duplicate email must be rejected");
    }

    [Fact]
    public async Task Register_PasswordIsHashed_NotStoredPlainText()
    {
        // Arrange
        using var ctx   = TestDbContextFactory.Create();
        var cfg         = JwtTestHelper.BuildConfig();
        var sut         = new AuthService(ctx, cfg);
        const string pw = "MySecurePass99!";
        var request     = new RegisterRequest("Alice", "Smith", "alice@test.com",
                                              pw, null, null);

        // Act
        await sut.RegisterAsync(request);
        var storedUser = ctx.Users.Single(u => u.Email == "alice@test.com");

        // Assert
        storedUser.PasswordHash.Should().NotBe(pw, "password must be hashed");
        BCrypt.Net.BCrypt.Verify(pw, storedUser.PasswordHash).Should().BeTrue();
    }

    // ── Login ─────────────────────────────────────────────────────────────────

    [Fact]
    public async Task Login_WithValidCredentials_ReturnsAuthResponse()
    {
        // Arrange
        using var ctx = TestDbContextFactory.Create();
        var cfg       = JwtTestHelper.BuildConfig();
        var sut       = new AuthService(ctx, cfg);

        // Act
        var result = await sut.LoginAsync(new LoginRequest("cecilia@test.com", "Password1!"));

        // Assert
        result.Should().NotBeNull();
        result!.Email.Should().Be("cecilia@test.com");
        result.Token.Should().NotBeNullOrWhiteSpace();
    }

    [Fact]
    public async Task Login_WithWrongPassword_ReturnsNull()
    {
        // Arrange
        using var ctx = TestDbContextFactory.Create();
        var cfg       = JwtTestHelper.BuildConfig();
        var sut       = new AuthService(ctx, cfg);

        // Act
        var result = await sut.LoginAsync(new LoginRequest("cecilia@test.com", "WrongPass!"));

        // Assert
        result.Should().BeNull("wrong password must be rejected");
    }

    [Fact]
    public async Task Login_WithNonExistentEmail_ReturnsNull()
    {
        // Arrange
        using var ctx = TestDbContextFactory.Create();
        var cfg       = JwtTestHelper.BuildConfig();
        var sut       = new AuthService(ctx, cfg);

        // Act
        var result = await sut.LoginAsync(new LoginRequest("ghost@test.com", "Password1!"));

        // Assert
        result.Should().BeNull();
    }

    [Fact]
    public async Task Login_GeneratedToken_ContainsExpectedClaims()
    {
        // Arrange
        using var ctx = TestDbContextFactory.Create();
        var cfg       = JwtTestHelper.BuildConfig();
        var sut       = new AuthService(ctx, cfg);

        // Act
        var result = await sut.LoginAsync(new LoginRequest("cecilia@test.com", "Password1!"));

        // Assert — decode and verify claims
        var handler  = new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler();
        var decoded  = handler.ReadJwtToken(result!.Token);
        decoded.Claims.Should().Contain(c =>
            c.Type == System.Security.Claims.ClaimTypes.Email &&
            c.Value == "cecilia@test.com");
    }
}
