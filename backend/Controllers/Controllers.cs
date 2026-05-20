using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.DTOs;
using PortfolioApi.Models;
using PortfolioApi.Services;

namespace PortfolioApi.Controllers;

// ══════════════════════════════════════════════════════════
// Profile Controller
// ══════════════════════════════════════════════════════════
[ApiController]
[Route("api/[controller]")]
public class ProfileController : ControllerBase
{
    private readonly IProfileService _service;
    private readonly IFileStorageService _fileStorage;

    public ProfileController(IProfileService service, IFileStorageService fileStorage)
    {
        _service = service;
        _fileStorage = fileStorage;
    }

    [HttpGet]
    public async Task<ActionResult<ProfileDto>> Get() => Ok(await _service.GetProfileAsync());

    [HttpPut]
    public async Task<ActionResult<ProfileDto>> Update([FromBody] UpdateProfileDto dto) =>
        Ok(await _service.UpdateProfileAsync(dto));

    [HttpPost("image")]
    public async Task<ActionResult<string>> UploadImage(IFormFile file)
    {
        var url = await _fileStorage.SaveFileAsync(file, "profile");
        await _service.UpdateProfileImageAsync(url);
        return Ok(new { url });
    }

    // Skills
    [HttpPost("skills")]
    public async Task<ActionResult<SkillDto>> AddSkill([FromBody] CreateSkillDto dto) =>
        Ok(await _service.AddSkillAsync(dto));

    [HttpDelete("skills/{id}")]
    public async Task<ActionResult> DeleteSkill(int id)
    {
        await _service.DeleteSkillAsync(id);
        return NoContent();
    }

    // Experience
    [HttpPost("experience")]
    public async Task<ActionResult<ExperienceDto>> AddExperience([FromBody] CreateExperienceDto dto) =>
        Ok(await _service.AddExperienceAsync(dto));

    [HttpDelete("experience/{id}")]
    public async Task<ActionResult> DeleteExperience(int id)
    {
        await _service.DeleteExperienceAsync(id);
        return NoContent();
    }

    // Education
    [HttpPost("education")]
    public async Task<ActionResult<EducationDto>> AddEducation([FromBody] CreateEducationDto dto) =>
        Ok(await _service.AddEducationAsync(dto));

    [HttpDelete("education/{id}")]
    public async Task<ActionResult> DeleteEducation(int id)
    {
        await _service.DeleteEducationAsync(id);
        return NoContent();
    }
}

// ══════════════════════════════════════════════════════════
// Blog Controller
// ══════════════════════════════════════════════════════════
[ApiController]
[Route("api/[controller]")]
public class BlogController : ControllerBase
{
    private readonly IBlogService _service;
    private readonly IFileStorageService _fileStorage;

    public BlogController(IBlogService service, IFileStorageService fileStorage)
    {
        _service = service;
        _fileStorage = fileStorage;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<BlogPostListDto>>> GetPosts(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 10,
        [FromQuery] bool publishedOnly = true, [FromQuery] string? tag = null) =>
        Ok(await _service.GetPostsAsync(page, pageSize, publishedOnly, tag));

    [HttpGet("{slug}")]
    public async Task<ActionResult<BlogPostDto>> GetBySlug(string slug)
    {
        var post = await _service.GetPostBySlugAsync(slug);
        return post == null ? NotFound() : Ok(post);
    }

    [HttpPost]
    public async Task<ActionResult<BlogPostDto>> Create([FromBody] CreateBlogPostDto dto) =>
        Ok(await _service.CreatePostAsync(dto));

    [HttpPut("{id}")]
    public async Task<ActionResult<BlogPostDto>> Update(int id, [FromBody] UpdateBlogPostDto dto) =>
        Ok(await _service.UpdatePostAsync(id, dto));

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        await _service.DeletePostAsync(id);
        return NoContent();
    }

    [HttpPost("{id}/cover")]
    public async Task<ActionResult<string>> UploadCover(int id, IFormFile file)
    {
        var url = await _fileStorage.SaveFileAsync(file, "blog");
        await _service.UpdateCoverImageAsync(id, url);
        return Ok(new { url });
    }
}

// ══════════════════════════════════════════════════════════
// Project Controller
// ══════════════════════════════════════════════════════════
[ApiController]
[Route("api/[controller]")]
public class ProjectController : ControllerBase
{
    private readonly IProjectService _service;
    private readonly IFileStorageService _fileStorage;

    public ProjectController(IProjectService service, IFileStorageService fileStorage)
    {
        _service = service;
        _fileStorage = fileStorage;
    }

    [HttpGet]
    public async Task<ActionResult<List<ProjectListDto>>> GetAll(
        [FromQuery] string? category = null, [FromQuery] bool? featured = null) =>
        Ok(await _service.GetProjectsAsync(category, featured));

    [HttpGet("{id}")]
    public async Task<ActionResult<ProjectDto>> Get(int id)
    {
        var project = await _service.GetProjectAsync(id);
        return project == null ? NotFound() : Ok(project);
    }

    [HttpPost]
    public async Task<ActionResult<ProjectDto>> Create([FromBody] CreateProjectDto dto) =>
        Ok(await _service.CreateProjectAsync(dto));

    [HttpPut("{id}")]
    public async Task<ActionResult<ProjectDto>> Update(int id, [FromBody] CreateProjectDto dto) =>
        Ok(await _service.UpdateProjectAsync(id, dto));

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        await _service.DeleteProjectAsync(id);
        return NoContent();
    }

    [HttpPost("{id}/image")]
    public async Task<ActionResult<string>> UploadImage(int id, IFormFile file)
    {
        var url = await _fileStorage.SaveFileAsync(file, "projects");
        await _service.UpdateProjectImageAsync(id, url);
        return Ok(new { url });
    }
}

// ══════════════════════════════════════════════════════════
// Contact Controller
// ══════════════════════════════════════════════════════════
[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly PortfolioDbContext _db;

    public ContactController(PortfolioDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<List<ContactMessageDto>>> GetAll() =>
        Ok(await _db.ContactMessages.OrderByDescending(c => c.CreatedAt)
            .Select(c => new ContactMessageDto(c.Id, c.Name, c.Email, c.Subject, c.Message, c.IsRead, c.CreatedAt))
            .ToListAsync());

    [HttpPost]
    public async Task<ActionResult> Create([FromBody] CreateContactMessageDto dto)
    {
        _db.ContactMessages.Add(new ContactMessage
        {
            Name = dto.Name, Email = dto.Email, Subject = dto.Subject, Message = dto.Message
        });
        await _db.SaveChangesAsync();
        return Ok(new { message = "Message sent successfully" });
    }

    [HttpPut("{id}/read")]
    public async Task<ActionResult> MarkRead(int id)
    {
        var msg = await _db.ContactMessages.FindAsync(id);
        if (msg != null) { msg.IsRead = true; await _db.SaveChangesAsync(); }
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var msg = await _db.ContactMessages.FindAsync(id);
        if (msg != null) { _db.ContactMessages.Remove(msg); await _db.SaveChangesAsync(); }
        return NoContent();
    }
}

// ══════════════════════════════════════════════════════════
// Gallery Controller
// ══════════════════════════════════════════════════════════
[ApiController]
[Route("api/[controller]")]
public class GalleryController : ControllerBase
{
    private readonly PortfolioDbContext _db;
    private readonly IFileStorageService _fileStorage;

    public GalleryController(PortfolioDbContext db, IFileStorageService fileStorage)
    {
        _db = db;
        _fileStorage = fileStorage;
    }

    [HttpGet]
    public async Task<ActionResult<List<GalleryPhotoDto>>> GetAll([FromQuery] string? category = null)
    {
        var query = _db.GalleryPhotos.AsQueryable();
        if (!string.IsNullOrWhiteSpace(category)) query = query.Where(g => g.Category == category);

        return Ok(await query.OrderBy(g => g.SortOrder)
            .Select(g => new GalleryPhotoDto(g.Id, g.ImageUrl, g.Title, g.Description, g.Category, g.SortOrder, g.CreatedAt))
            .ToListAsync());
    }

    [HttpPost]
    public async Task<ActionResult<GalleryPhotoDto>> Upload([FromForm] CreateGalleryPhotoDto dto, IFormFile file)
    {
        var url = await _fileStorage.SaveFileAsync(file, "gallery");
        var photo = new GalleryPhoto
        {
            ImageUrl = url, Title = dto.Title, Description = dto.Description,
            Category = dto.Category, SortOrder = dto.SortOrder
        };
        _db.GalleryPhotos.Add(photo);
        await _db.SaveChangesAsync();
        return Ok(new GalleryPhotoDto(photo.Id, photo.ImageUrl, photo.Title, photo.Description, photo.Category, photo.SortOrder, photo.CreatedAt));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var photo = await _db.GalleryPhotos.FindAsync(id);
        if (photo != null)
        {
            _fileStorage.DeleteFile(photo.ImageUrl);
            _db.GalleryPhotos.Remove(photo);
            await _db.SaveChangesAsync();
        }
        return NoContent();
    }
}
