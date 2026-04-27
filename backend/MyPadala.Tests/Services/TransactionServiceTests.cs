using FluentAssertions;
using MyPadala.API.Services;
using MyPadala.Tests.Helpers;
using Xunit;

namespace MyPadala.Tests.Services;

public class TransactionServiceTests
{
    [Fact]
    public async Task GetByCardAsync_ValidOwner_ReturnsAllTransactions()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new TransactionService(ctx);

        var result = await sut.GetByCardAsync(cardId: 1, userId: 1);

        result.Should().HaveCount(3);
    }

    [Fact]
    public async Task GetByCardAsync_OrderedByDateDescending()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new TransactionService(ctx);

        var result = (await sut.GetByCardAsync(1, 1)).ToList();

        result.Should().BeInDescendingOrder(t => t.TransactionDate,
            "most recent transactions must appear first");
    }

    [Fact]
    public async Task GetByCardAsync_WrongOwner_ReturnsEmpty()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new TransactionService(ctx);

        var result = await sut.GetByCardAsync(cardId: 1, userId: 99);

        result.Should().BeEmpty("user 99 does not own card 1");
    }

    [Fact]
    public async Task GetByCardAsync_RefundTransaction_HasPositiveAmount()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new TransactionService(ctx);

        var txs    = await sut.GetByCardAsync(1, 1);
        var refund = txs.Single(t => t.Type == "Refund");

        refund.Amount.Should().BeGreaterThan(0,
            "amount is always stored as positive; sign is derived from Type");
    }

    [Fact]
    public async Task GetByCardAsync_AllAmounts_ArePositive()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new TransactionService(ctx);

        var txs = await sut.GetByCardAsync(1, 1);

        txs.Should().OnlyContain(t => t.Amount > 0,
            "amounts are stored positive; type (Purchase/Refund) determines sign");
    }

    [Fact]
    public async Task GetByCardAsync_UnknownCard_ReturnsEmpty()
    {
        using var ctx = TestDbContextFactory.Create();
        var sut       = new TransactionService(ctx);

        var result = await sut.GetByCardAsync(cardId: 999, userId: 1);

        result.Should().BeEmpty();
    }
}
