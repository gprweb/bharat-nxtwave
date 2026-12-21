
using BharatNXTWave.API.Data;
using BharatNXTWave.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BharatNXTWave.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactEnquiriesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ContactEnquiriesController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> Create(ContactEnquiry enquiry)
        {
            _context.ContactEnquiries.Add(enquiry);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Your enquiry has been submitted successfully.",
                id = enquiry.Id
            });
        }
    }
}
