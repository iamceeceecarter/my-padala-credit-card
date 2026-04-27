using Microsoft.EntityFrameworkCore;
using MyPadala.API.Data;
using MyPadala.API.Models;

namespace MyPadala.Tests.Helpers;

/// <summary>
/// Creates an in-memory EF Core context pre-seeded with deterministic test data.
/// </summary>
public static class TestDbContextFactory
{
    public static AppDbContext Create(string dbName = "TestDb")
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: dbName + "_" + Guid.NewGuid())
            .Options;

        var ctx = new AppDbContext(options);
        ctx.Database.EnsureCreated();
        Seed(ctx);
        return ctx;
    }

    private static void Seed(AppDbContext ctx)
    {
        var user = new User
        {
            Id           = 1,
            FirstName    = "Cecilia",
            LastName     = "Carter",
            Email        = "cecilia@test.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Password1!"),
            Role         = "Member",
            IsActive     = true
        };
        ctx.Users.Add(user);

        var card = new CreditCard
        {
            Id               = 1,
            UserId           = 1,
            CardNumber       = "4111111111114521",
            CardType         = "Visa",
            CreditLimit      = 10000m,
            AvailableBalance = 9150m,
            CurrentBalance   = 850m,
            MinimumPayment   = 25m,
            APR              = 0.1999m,
            StatementDate    = DateTime.UtcNow.AddDays(-15),
            PaymentDueDate   = DateTime.UtcNow.AddDays(15),
            Status           = "Active"
        };
        ctx.CreditCards.Add(card);

        ctx.Transactions.AddRange(
            new Transaction { Id = 1, CreditCardId = 1, MerchantName = "Walmart",   Category = "Grocery",    Amount = 45.20m,  Type = "Purchase", Status = "Posted",  TransactionDate = DateTime.UtcNow.AddDays(-1) },
            new Transaction { Id = 2, CreditCardId = 1, MerchantName = "Amazon",    Category = "Shopping",   Amount = 129.99m, Type = "Purchase", Status = "Pending", TransactionDate = DateTime.UtcNow.AddDays(-2) },
            new Transaction { Id = 3, CreditCardId = 1, MerchantName = "Nike",      Category = "Retail",     Amount = 89.00m,  Type = "Refund",   Status = "Posted",  TransactionDate = DateTime.UtcNow.AddDays(-3) }
        );

        ctx.Payments.Add(new Payment
        {
            Id                 = 1,
            CreditCardId       = 1,
            Amount             = 100m,
            Method             = "ACH",
            Status             = "Scheduled",
            ScheduledDate      = DateTime.UtcNow.AddDays(5),
            ConfirmationNumber = "ABC1234567"
        });

        ctx.SaveChanges();
    }
}
