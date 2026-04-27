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

public class PaymentsControllerTests
{
    private static PaymentsController BuildController(
        Mock<IPaymentService> mock, int userId = 1)
    {
        var controller = new PaymentsController(mock.Object);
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

    [Fact]
    public async Task Schedule_ValidRequest_Returns200()
    {
        var mock = new Mock<IPaymentService>();
        mock.Setup(s => s.SchedulePaymentAsync(1, It.IsAny<PaymentRequest>()))
            .ReturnsAsync(true);
        var controller = BuildController(mock, 1);

        var result = await controller.Schedule(
            new PaymentRequest(1, 250m, DateTime.UtcNow.AddDays(5), "ACH"));

        result.Should().BeOfType<OkObjectResult>();
    }

    [Fact]
    public async Task Schedule_InvalidCard_Returns400()
    {
        var mock = new Mock<IPaymentService>();
        mock.Setup(s => s.SchedulePaymentAsync(1, It.IsAny<PaymentRequest>()))
            .ReturnsAsync(false);
        var controller = BuildController(mock, 1);

        var result = await controller.Schedule(
            new PaymentRequest(99, 100m, DateTime.UtcNow.AddDays(1), "ACH"));

        result.Should().BeOfType<BadRequestResult>();
    }

    [Fact]
    public async Task GetByCard_ValidCard_Returns200WithPayments()
    {
        var payments = new List<PaymentDto>
        {
            new(1, 100m, "ACH", "Scheduled",
                DateTime.UtcNow.AddDays(5), null, "ABC1234567")
        };
        var mock = new Mock<IPaymentService>();
        mock.Setup(s => s.GetPaymentsAsync(1, 1)).ReturnsAsync(payments);
        var controller = BuildController(mock, 1);

        var result = await controller.GetByCard(1);

        var ok = result.Should().BeOfType<OkObjectResult>().Subject;
        ok.Value.Should().BeAssignableTo<IEnumerable<PaymentDto>>();
    }
}
