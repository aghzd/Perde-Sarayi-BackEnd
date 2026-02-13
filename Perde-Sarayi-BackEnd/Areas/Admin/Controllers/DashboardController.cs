using Microsoft.AspNetCore.Mvc;

namespace Perde_Sarayi_BackEnd.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
