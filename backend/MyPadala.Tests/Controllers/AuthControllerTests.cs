using FluentAssertions;
using Microsoft.AspNetCore.Mvc;
using Moq;
using MyPadala.API.Controllers;
using MyPadala.API.DTOs;
using MyPadala.API.Services;
using Xunit;

namespace MyPadala.Tests.Controllers;

public class AuthControllerTests
{
    private readonly Mock<IAuthService> _mockAuth = new();

    // ── Register ──────────────────────────────────────────────────────────────

    [Fact]
    public async Task Register_Success_Returns200WithToken()
    {
        var expected = new AuthResponse("jwt-token", "john@test.com", "Member", "John Doe");
        _mockAuth.Setup(s => s.RegisterAsync(It.IsAny<RegisterRequest>()))
                 .ReturnsAsync(expected);
        var controller = new AuthController(_mockAuth.Object);

        var result = await controller.Register(
            new RegisterRequest("John", "Doe", "john@test.com", "Password1!", null, null));

        var ok = result.Should().BeOfType<OkObjectResult>().Subject;
        ok.Value.Should().BeEquivalentTo(expected);
    }

    [Fact]
    public async Task Register_DuplicateEmail_Returns409Conflict()
    {
        _mockAuth.Setup(s => s.RegisterAsync(It.IsAny<RegisterRequest>()))
                 .ReturnsAsync((AuthResponse?)null);
        var controller = new AuthController(_mockAuth.Object);

        var result = await controller.Register(
            new RegisterRequest("Jane", "Doe", "dup@test.com", "Password1!", null, null));

        result.Should().BeOfType<ConflictObjectResult>();
    }

    // ── Login ─────────────────────────────────────────────────────────────────

    [Fact]
    public async Task Login_ValidCredentials_Returns200WithToken()
    {
        var expected = new AuthResponse("jwt-token", "cecilia@test.com", "Member", "Cecilia Carter");
        _mockAuth.Setup(s => s.LoginAsync(It.IsAny<LoginRequest>()))
                 .ReturnsAsync(expected);
        var controller = new AuthController(_mockAuth.Object);

        var result = await controller.Login(new LoginRequest("cecilia@test.com", "Password1!"));

        var ok = result.Should().BeOfType<OkObjectResult>().Subject;
        ok.Value.Should().BeEquivalentTo(expected);
    }

    [Fact]
    public async Task Login_InvalidCredentials_Returns401()
    {
        _mockAuth.Setup(s => s.LoginAsync(It.IsAny<LoginRequest>()))
                 .ReturnsAsync((AuthResponse?)null);
        var controller = new AuthController(_mockAuth.Object);

        var result = await controller.Login(new LoginRequest("x@test.com", "wrong"));

        result.Should().BeOfType<UnauthorizedObjectResult>();
    }
}
