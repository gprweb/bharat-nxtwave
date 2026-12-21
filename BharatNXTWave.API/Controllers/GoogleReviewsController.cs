
using Microsoft.AspNetCore.Mvc;

namespace BharatNXTWave.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GoogleReviewsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetReviews()
        {
            return Ok(new
            {
                success = true,
                message = "Google Reviews API is working!",
                reviews = new object[] { }
            });
        }
    }
}
