
using BharatNXTWave.API.Models;
using Microsoft.EntityFrameworkCore;

namespace BharatNXTWave.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<ContactEnquiry> ContactEnquiries { get; set; }
    }
}
