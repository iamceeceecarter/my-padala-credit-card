using MyPadala.API.DTOs;
namespace MyPadala.API.Services;
public interface ICreditCardService
{
    Task<IEnumerable<CreditCardDto>> GetByUserAsync(int userId);
    Task<CreditCardDto?> GetByIdAsync(int cardId, int userId);
    Task<bool> FreezeCardAsync(int cardId, int userId);
    Task<bool> UnfreezeCardAsync(int cardId, int userId);
}
