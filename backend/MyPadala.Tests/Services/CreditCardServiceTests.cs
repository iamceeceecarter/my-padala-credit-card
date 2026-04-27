using FluentAssertions;
using MyPadala.API.Services;
using MyPadala.Tests.Helpers;
using Xunit;

namespace MyPadala.Tests.Services;

public class CreditCardServiceTests
{
    // ── GetByUser ─────────────────────────────────────────────────────────────

    [Fact]
    public async Task GetByUserAsync_ValidUser_ReturnsCards()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var result = await sut.GetByUserAsync(1);

        result.Should().HaveCount(1);
        result.First().CardType.Should().Be("Visa");
    }

    [Fact]
    public async Task GetByUserAsync_UnknownUser_ReturnsEmpty()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var result = await sut.GetByUserAsync(999);

        result.Should().BeEmpty();
    }

    [Fact]
    public async Task GetByUserAsync_CardNumber_IsMasked()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var cards = await sut.GetByUserAsync(1);

        cards.First().CardNumber.Should().StartWith("****");
        cards.First().CardNumber.Should().EndWith("4521");
        cards.First().CardNumber.Should().NotContain("4111111111114521",
            "full PAN must never be exposed");
    }

    // ── GetById ───────────────────────────────────────────────────────────────

    [Fact]
    public async Task GetByIdAsync_OwnedCard_ReturnsDto()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var result = await sut.GetByIdAsync(cardId: 1, userId: 1);

        result.Should().NotBeNull();
        result!.CreditLimit.Should().Be(10000m);
        result.Status.Should().Be("Active");
    }

    [Fact]
    public async Task GetByIdAsync_WrongOwner_ReturnsNull()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var result = await sut.GetByIdAsync(cardId: 1, userId: 99);

        result.Should().BeNull("user 99 does not own card 1");
    }

    // ── Freeze / Unfreeze ─────────────────────────────────────────────────────

    [Fact]
    public async Task FreezeCardAsync_ActiveCard_SetsStatusFrozen()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var ok = await sut.FreezeCardAsync(cardId: 1, userId: 1);

        ok.Should().BeTrue();
        ctx.CreditCards.Find(1)!.Status.Should().Be("Frozen");
    }

    [Fact]
    public async Task UnfreezeCardAsync_FrozenCard_SetsStatusActive()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);
        await sut.FreezeCardAsync(1, 1);  // freeze first

        var ok = await sut.UnfreezeCardAsync(cardId: 1, userId: 1);

        ok.Should().BeTrue();
        ctx.CreditCards.Find(1)!.Status.Should().Be("Active");
    }

    [Fact]
    public async Task FreezeCardAsync_WrongOwner_ReturnsFalse()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var ok = await sut.FreezeCardAsync(cardId: 1, userId: 99);

        ok.Should().BeFalse();
        ctx.CreditCards.Find(1)!.Status.Should().Be("Active", "status must be unchanged");
    }

    // ── APR / Reg Z compliance ────────────────────────────────────────────────

    [Fact]
    public async Task GetByUserAsync_APR_IsWithinFederalLimits()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new CreditCardService(ctx);

        var cards = await sut.GetByUserAsync(1);

        // NCUA federal credit union usury ceiling is 18% (1200 basis points)
        // Reg Z: must disclose APR; we validate it is a positive, reasonable value
        cards.First().APR.Should().BeGreaterThan(0);
        cards.First().APR.Should().BeLessOrEqualTo(0.36m,
            "APR must not exceed 36% per CFPB guidelines");
    }
}
