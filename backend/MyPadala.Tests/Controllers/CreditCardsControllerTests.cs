using System.Security.Claims;
using FluentAssertions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using MyPadala.API.Controllers;
using MyPadala.API.DTOs;
using MyPadala.API.Services;
using Xunit;

namespace MyPadala.Tests.Controllers;

public class CreditCardsControllerTests
{
    private static CreditCardsController BuildController(
        Mock<ICreditCardService> mock, int userId = 1)
    {
        var controller = new CreditCardsController(mock.Object);
        var claims     = new[] { new Claim(ClaimTypes.NameIdentifier, userId.ToString()) };
        controller.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext
            {
                User = new ClaimsPrincipal(new ClaimsIdentity(claims, "TestAuth"))
            }
        };
        return controller;
    }

    private static CreditCardDto SampleDto() => new(
        Id: 1, CardNumber: "**** 4521", CardType: "Visa",
        CreditLimit: 10000m, AvailableBalance: 9150m, CurrentBalance: 850m,
        MinimumPayment: 25m, APR: 0.1999m,
        StatementDate: DateTime.UtcNow.AddDays(-15),
        PaymentDueDate: DateTime.UtcNow.AddDays(15),
        Status: "Active");

    // ── GetAll ────────────────────────────────────────────────────────────────

    [Fact]
    public async Task GetAll_AuthenticatedUser_Returns200WithCards()
    {
        var mock = new Mock<ICreditCardService>();
        mock.Setup(s => s.GetByUserAsync(1)).ReturnsAsync(new[] { SampleDto() });
        var controller = BuildController(mock, userId: 1);

        var result = await controller.GetAll();

        var ok = result.Should().BeOfType<OkObjectResult>().Subject;
        var cards = ok.Value.Should().BeAssignableTo<IEnumerable<CreditCardDto>>().Subject;
        cards.Should().HaveCount(1);
    }

    // ── GetById ───────────────────────────────────────────────────────────────

    [Fact]
    public async Task GetById_ExistingCard_Returns200()
    {
        var mock = new Mock<ICreditCardService>();
        mock.Setup(s => s.GetByIdAsync(1, 1)).ReturnsAsync(SampleDto());
        var controller = BuildController(mock, userId: 1);

        var result = await controller.GetById(1);

        result.Should().BeOfType<OkObjectResult>();
    }

    [Fact]
    public async Task GetById_NotFound_Returns404()
    {
        var mock = new Mock<ICreditCardService>();
        mock.Setup(s => s.GetByIdAsync(99, 1)).ReturnsAsync((CreditCardDto?)null);
        var controller = BuildController(mock, userId: 1);

        var result = await controller.GetById(99);

        result.Should().BeOfType<NotFoundResult>();
    }

    // ── Freeze / Unfreeze ─────────────────────────────────────────────────────

    [Fact]
    public async Task Freeze_OwnedCard_Returns204()
    {
        var mock = new Mock<ICreditCardService>();
        mock.Setup(s => s.FreezeCardAsync(1, 1)).ReturnsAsync(true);
        var controller = BuildController(mock, userId: 1);

        var result = await controller.Freeze(1);

        result.Should().BeOfType<NoContentResult>();
    }

    [Fact]
    public async Task Freeze_NotOwned_Returns404()
    {
        var mock = new Mock<ICreditCardService>();
        mock.Setup(s => s.FreezeCardAsync(99, 1)).ReturnsAsync(false);
        var controller = BuildController(mock, userId: 1);

        var result = await controller.Freeze(99);

        result.Should().BeOfType<NotFoundResult>();
    }

    [Fact]
    public async Task Unfreeze_FrozenCard_Returns204()
    {
        var mock = new Mock<ICreditCardService>();
        mock.Setup(s => s.UnfreezeCardAsync(1, 1)).ReturnsAsync(true);
        var controller = BuildController(mock, userId: 1);

        var result = await controller.Unfreeze(1);

        result.Should().BeOfType<NoContentResult>();
    }
}
