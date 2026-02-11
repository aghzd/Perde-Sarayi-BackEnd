using Microsoft.EntityFrameworkCore;
using Perde_Sarayi_BackEnd.Models;

namespace Perde_Sarayi_BackEnd.Data
{
    public class AppDbContext:DbContext
    {
        public DbSet<Product> Products { get; set; }
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    }
}