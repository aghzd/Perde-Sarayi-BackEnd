using Perde_Sarayi_BackEnd.Data;
using Perde_Sarayi_BackEnd.Models;
using Perde_Sarayi_BackEnd.Services.Interfaces;

namespace Perde_Sarayi_BackEnd.Services
{
    public class ProductService : IProductService
    {
        private readonly AppDbContext _context;
        public ProductService(AppDbContext context)
        {
            _context = context;
        }
        public Task<IEnumerable<Product>> GetAllAsync()
        {
            throw new NotImplementedException();
        }
    }
}