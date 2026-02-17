using Microsoft.AspNetCore.Mvc;
using Perde_Sarayi_BackEnd.Services.Interfaces;
using Perde_Sarayi_BackEnd.ViewModels.Product;
using System.Threading.Tasks;

namespace Perde_Sarayi_BackEnd.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class ProductController : Controller
    {
        private readonly IProductService _productService;
        public ProductController(IProductService productService)
        {
            _productService = productService;   
        }
        public async Task<IActionResult> Index()
        {
            var products = await _productService.GetAllAsync();
            return View(products);
        }


        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Create(ProductCreateVM model)
        {
            if(!ModelState.IsValid)
            {
                return View();
            }
            await _productService.CreateAsync(model);
            return RedirectToAction(nameof(Index));
        }




    }
}