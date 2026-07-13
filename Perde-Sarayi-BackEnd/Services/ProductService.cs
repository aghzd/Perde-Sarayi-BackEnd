using Microsoft.EntityFrameworkCore;
using Perde_Sarayi_BackEnd.Data;
using Perde_Sarayi_BackEnd.Models;
using Perde_Sarayi_BackEnd.Services.Interfaces;
using Perde_Sarayi_BackEnd.ViewModels.Product;

namespace Perde_Sarayi_BackEnd.Services
{
    public class ProductService : IProductService
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;
        public ProductService(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        public async Task CreateAsync(ProductCreateVM request)
        {
            string fileName = Guid.NewGuid().ToString() + "_" + request.Image.FileName;
            string filePath = Path.Combine(_env.WebRootPath, "img", fileName);

            using FileStream stream = new(filePath, FileMode.Create);
            await request.Image.CopyToAsync(stream);

            var product = new Product
            {
                Name = request.Name,
                Description = request.Description,
                Price = request.Price,
                Image = fileName
            };
            await _context.Products.AddAsync(product);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Product product)
        {

            string folderPath = Path.Combine(_env.WebRootPath, "img");

            string imagePath = Path.Combine(folderPath, product.Image);
            if (System.IO.File.Exists(imagePath))
            {
                System.IO.File.Delete(imagePath);
            }

            _context.Remove(product);
            await _context.SaveChangesAsync();
        }

        public async Task EditAsync(Product product, ProductEditVM request)
        {
            product.Name = request.Name;
            product.Description = request.Description;
            product.Price = request.Price;
            string oldImageFileName = product.Image;
            if(request.EditImage != null && request.EditImage.Length > 0)
            {
                string originalFileName = Path.GetFileName(request.EditImage.FileName);
                string fileName = Guid.NewGuid() + "_" + originalFileName;

                string folderPath = Path.Combine(_env.WebRootPath, "img");
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                string filePath = Path.Combine(folderPath, fileName);
                using FileStream stream = new(filePath, FileMode.Create);
                await request.EditImage.CopyToAsync(stream);

                product.Image = fileName;

                if (!string.IsNullOrEmpty(oldImageFileName))
                {
                    string oldPath = Path.Combine(folderPath, oldImageFileName);
                    if (System.IO.File.Exists(oldPath))
                    {
                        System.IO.File.Delete(oldPath);
                    }
                }
            } 

            await _context.SaveChangesAsync();

        }

        public async Task<IEnumerable<ProductVM>> GetAllAsync()
        {
            var products = await _context.Products.ToListAsync();
            var result = products.Select(p => new ProductVM
            {
                Id = p.Id,
                Price = p.Price,
                Image = p.Image,
                Name = p.Name,
                Description = p.Description
            }); 

            return result;
        }

        public async Task<Product> GetByIdAsync(int id)
        {
            var product = await _context.Products.FindAsync(id);
            return product;
        }

    }
}