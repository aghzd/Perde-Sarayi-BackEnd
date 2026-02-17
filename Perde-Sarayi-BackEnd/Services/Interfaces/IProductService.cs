using Perde_Sarayi_BackEnd.ViewModels.Product;

namespace Perde_Sarayi_BackEnd.Services.Interfaces
{
    public interface IProductService
    {
        Task<IEnumerable<ProductVM>> GetAllAsync();
        Task CreateAsync(ProductCreateVM request);
    }
}