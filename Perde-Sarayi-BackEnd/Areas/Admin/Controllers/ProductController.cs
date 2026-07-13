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
            if (!ModelState.IsValid)
            {
                return View();
            }
            await _productService.CreateAsync(model);
            return RedirectToAction(nameof(Index));
        }

        [HttpPost]
        public async Task<IActionResult> Delete(int id)
        {
            var product = await _productService.GetByIdAsync(id);
            await _productService.DeleteAsync(product);
            return RedirectToAction(nameof(Index));
        }

        [HttpGet]
        public async Task<IActionResult> Detail(int id)
        {
            var product = await _productService.GetByIdAsync(id);
            return View(product);
        }

        [HttpGet]
        public async Task<IActionResult> Edit(int id)
        {
            var product = await _productService.GetByIdAsync(id);
            if (product == null) return NotFound();
            var model = new ProductEditVM
            {
                Name = product.Name,
                Description = product.Description,
                Price = product.Price,
                ImagePath = product.Image
            };

            return View(model);
        }

        [HttpPost]
        public async Task<IActionResult> Edit(int id,ProductEditVM request)
        {
            var product = await _productService.GetByIdAsync(id);
            if (product == null) return NotFound();



            if (request.EditImage != null)
            {
                if (!request.EditImage.ContentType.StartsWith("image/"))
                {
                    ModelState.AddModelError("EditImage", "Only image files are allowed.");
                }
            }

            if (!ModelState.IsValid)
            {
                return View(request);
            }

            await _productService.EditAsync(product, request);
            return RedirectToAction(nameof(Index));
        }


    }
}