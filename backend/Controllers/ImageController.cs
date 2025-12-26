using Microsoft.AspNetCore.Mvc;

namespace ImageToBase64.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ImageController : ControllerBase
{
    private readonly ILogger<ImageController> _logger;
    private const long MaxFileSize = 10 * 1024 * 1024; // 10MB

    public ImageController(ILogger<ImageController> logger)
    {
        _logger = logger;
    }

    [HttpPost("convert")]
    public async Task<IActionResult> ConvertToBase64(IFormFile file)
    {
        try
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest(new { error = "Không có file được upload" });
            }

            if (file.Length > MaxFileSize)
            {
                return BadRequest(new { error = "File quá lớn. Kích thước tối đa là 10MB" });
            }

            // Validate file type
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp" };
            var fileExtension = Path.GetExtension(file.FileName).ToLowerInvariant();
            
            if (!allowedExtensions.Contains(fileExtension))
            {
                return BadRequest(new { error = "Định dạng file không được hỗ trợ. Chỉ chấp nhận: JPG, JPEG, PNG, GIF, BMP, WEBP" });
            }

            using var memoryStream = new MemoryStream();
            await file.CopyToAsync(memoryStream);
            var imageBytes = memoryStream.ToArray();

            // Convert to base64
            var base64String = Convert.ToBase64String(imageBytes);
            var dataUri = $"data:{file.ContentType};base64,{base64String}";

            return Ok(new
            {
                success = true,
                base64 = base64String,
                dataUri = dataUri,
                fileName = file.FileName,
                fileSize = file.Length,
                contentType = file.ContentType
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Lỗi khi convert image to base64");
            return StatusCode(500, new { error = "Đã xảy ra lỗi khi xử lý file" });
        }
    }

    [HttpGet("health")]
    public IActionResult Health()
    {
        return Ok(new { status = "OK", message = "API đang hoạt động" });
    }
}

