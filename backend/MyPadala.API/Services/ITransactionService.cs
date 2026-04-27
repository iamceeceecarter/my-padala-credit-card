using MyPadala.API.DTOs;
namespace MyPadala.API.Services;
public interface ITransactionService
{
    Task<IEnumerable<TransactionDto>> GetByCardAsync(int cardId, int userId);
}
