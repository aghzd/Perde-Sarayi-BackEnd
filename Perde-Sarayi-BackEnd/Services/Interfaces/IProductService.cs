using Perde_Sarayi_BackEnd.Models;

namespace Perde_Sarayi_BackEnd.Services.Interfaces
{
    public interface IProductService
    {
        Task<IEnumerable<Product>> GetAllAsync();
    }
}