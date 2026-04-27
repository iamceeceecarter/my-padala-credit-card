using FluentAssertions;
using MyPadala.API.DTOs;
using MyPadala.API.Services;
using MyPadala.Tests.Helpers;
using Xunit;

namespace MyPadala.Tests.Services;

public class PaymentServiceTests
{
    // ── Schedule Payment ──────────────────────────────────────────────────────

    [Fact]
    public async Task SchedulePaymentAsync_ValidRequest_ReturnsTrueAndPersists()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);
        var req       = new PaymentRequest(
            CreditCardId:  1,
            Amount:        250m,
            ScheduledDate: DateTime.UtcNow.AddDays(7),
            Method:        "ACH");

        var ok = await sut.SchedulePaymentAsync(userId: 1, req);

        ok.Should().BeTrue();
        ctx.Payments.Count(p => p.CreditCardId == 1).Should().Be(2,
            "seeded payment + new scheduled payment");
    }

    [Fact]
    public async Task SchedulePaymentAsync_WrongOwner_ReturnsFalse()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);
        var req       = new PaymentRequest(1, 100m, DateTime.UtcNow.AddDays(1), "ACH");

        var ok = await sut.SchedulePaymentAsync(userId: 99, req);

        ok.Should().BeFalse();
    }

    [Fact]
    public async Task SchedulePaymentAsync_ConfirmationNumber_IsGenerated()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);
        var req       = new PaymentRequest(1, 50m, DateTime.UtcNow.AddDays(3), "Online");

        await sut.SchedulePaymentAsync(1, req);
        var newPayment = ctx.Payments
            .OrderByDescending(p => p.Id)
            .First();

        newPayment.ConfirmationNumber.Should().NotBeNullOrWhiteSpace();
        newPayment.ConfirmationNumber!.Length.Should().Be(10);
    }

    [Fact]
    public async Task SchedulePaymentAsync_DefaultStatus_IsScheduled()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);
        var req       = new PaymentRequest(1, 75m, DateTime.UtcNow.AddDays(2), "Check");

        await sut.SchedulePaymentAsync(1, req);
        var newPayment = ctx.Payments.OrderByDescending(p => p.Id).First();

        newPayment.Status.Should().Be("Scheduled");
    }

    // ── Get Payments ──────────────────────────────────────────────────────────

    [Fact]
    public async Task GetPaymentsAsync_ValidOwner_ReturnsPayments()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);

        var result = await sut.GetPaymentsAsync(cardId: 1, userId: 1);

        result.Should().HaveCount(1);
        result.First().Amount.Should().Be(100m);
    }

    [Fact]
    public async Task GetPaymentsAsync_WrongOwner_ReturnsEmpty()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);

        var result = await sut.GetPaymentsAsync(cardId: 1, userId: 99);

        result.Should().BeEmpty();
    }

    [Fact]
    public async Task GetPaymentsAsync_OrderedByScheduledDateDescending()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new PaymentService(ctx);

        // schedule two more payments
        await sut.SchedulePaymentAsync(1, new PaymentRequest(1, 50m,  DateTime.UtcNow.AddDays(1),  "ACH"));
        await sut.SchedulePaymentAsync(1, new PaymentRequest(1, 150m, DateTime.UtcNow.AddDays(10), "ACH"));

        var result = (await sut.GetPaymentsAsync(1, 1)).ToList();

        result.Should().BeInDescendingOrder(p => p.ScheduledDate);
    }
}
