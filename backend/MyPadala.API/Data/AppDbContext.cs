using Microsoft.EntityFrameworkCore;
using MyPadala.API.Models;

namespace MyPadala.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User>        Users        { get; set; }
    public DbSet<CreditCard>  CreditCards  { get; set; }
    public DbSet<Transaction> Transactions { get; set; }
    public DbSet<Payment>     Payments     { get; set; }

    protected override void OnModelCreating(ModelBuilder mb)
    {
        mb.Entity<User>().HasIndex(u => u.Email).IsUnique();
        mb.Entity<CreditCard>().Property(c => c.APR).HasPrecision(5, 4);
        mb.Entity<CreditCard>().Property(c => c.CreditLimit).HasPrecision(18, 2);
        mb.Entity<CreditCard>().Property(c => c.CurrentBalance).HasPrecision(18, 2);
        mb.Entity<Transaction>().Property(t => t.Amount).HasPrecision(18, 2);
        mb.Entity<Payment>().Property(p => p.Amount).HasPrecision(18, 2);
    }
}
