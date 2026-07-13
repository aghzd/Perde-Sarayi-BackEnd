using System.ComponentModel.DataAnnotations;

namespace Perde_Sarayi_BackEnd.ViewModels.Product
{
    public class ProductEditVM
    {
        public string? Name { get; set; }
        public string? Description { get; set; }
        public decimal Price { get; set; }
        public IFormFile? EditImage { get; set; }
        public string? ImagePath { get; set; }
    }
}