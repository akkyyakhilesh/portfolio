using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.DTOs;
using PortfolioApi.Models;
using System.Text.RegularExpressions;

namespace PortfolioApi.Services;

// ══════════════════════════════════════════════════════════
// Profile Service
// ══════════════════════════════════════════════════════════
public interface IProfileService
{
    Task<ProfileDto> GetProfileAsync();
    Task<ProfileDto> UpdateProfileAsync(UpdateProfileDto dto);
    Task UpdateProfileImageAsync(string imageUrl);
    Task<SkillDto> AddSkillAsync(CreateSkillDto dto);
    Task DeleteSkillAsync(int id);
    Task<ExperienceDto> AddExperienceAsync(CreateExperienceDto dto);
    Task DeleteExperienceAsync(int id);
    Task<EducationDto> AddEducationAsync(CreateEducationDto dto);
    Task DeleteEducationAsync(int id);
}

public class ProfileService : IProfileService
{
    private readonly PortfolioDbContext _db;
    public ProfileService(PortfolioDbContext db) => _db = db;

    public async Task<ProfileDto> GetProfileAsync()
    {
        var p = await _db.Profiles
            .Include(x => x.Skills)
            .Include(x => x.Experiences)
            .Include(x => x.Educations)
            .FirstOrDefaultAsync() ?? throw new Exception("Profile not found");

        return MapProfile(p);
    }

    public async Task<ProfileDto> UpdateProfileAsync(UpdateProfileDto dto)
    {
        var p = await _db.Profiles
            .Include(x => x.Skills)
            .Include(x => x.Experiences)
            .Include(x => x.Educations)
            .FirstOrDefaultAsync() ?? throw new Exception("Profile not found");

        p.FullName = dto.FullName;
        p.Title = dto.Title;
        p.Bio = dto.Bio;
        p.Email = dto.Email;
        p.Phone = dto.Phone;
        p.Location = dto.Location;
        p.LinkedInUrl = dto.LinkedInUrl;
        p.GitHubUrl = dto.GitHubUrl;
        p.TwitterUrl = dto.TwitterUrl;
        p.WebsiteUrl = dto.WebsiteUrl;
        p.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        return MapProfile(p);
    }

    public async Task UpdateProfileImageAsync(string imageUrl)
    {
        var p = await _db.Profiles.FirstOrDefaultAsync() ?? throw new Exception("Profile not found");
        p.ProfileImageUrl = imageUrl;
        p.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
    }

    public async Task<SkillDto> AddSkillAsync(CreateSkillDto dto)
    {
        var skill = new Skill { Name = dto.Name, Category = dto.Category, Proficiency = dto.Proficiency, ProfileId = 1 };
        _db.Skills.Add(skill);
        await _db.SaveChangesAsync();
        return new SkillDto(skill.Id, skill.Name, skill.Category, skill.Proficiency);
    }

    public async Task DeleteSkillAsync(int id)
    {
        var skill = await _db.Skills.FindAsync(id);
        if (skill != null) { _db.Skills.Remove(skill); await _db.SaveChangesAsync(); }
    }

    public async Task<ExperienceDto> AddExperienceAsync(CreateExperienceDto dto)
    {
        var exp = new Experience
        {
            Company = dto.Company, Position = dto.Position, Description = dto.Description,
            StartDate = dto.StartDate, EndDate = dto.EndDate, IsCurrent = dto.IsCurrent,
            Location = dto.Location, ProfileId = 1
        };
        _db.Experiences.Add(exp);
        await _db.SaveChangesAsync();
        return new ExperienceDto(exp.Id, exp.Company, exp.Position, exp.Description,
            exp.StartDate, exp.EndDate, exp.IsCurrent, exp.Location);
    }

    public async Task DeleteExperienceAsync(int id)
    {
        var exp = await _db.Experiences.FindAsync(id);
        if (exp != null) { _db.Experiences.Remove(exp); await _db.SaveChangesAsync(); }
    }

    public async Task<EducationDto> AddEducationAsync(CreateEducationDto dto)
    {
        var edu = new Education
        {
            Institution = dto.Institution, Degree = dto.Degree, FieldOfStudy = dto.FieldOfStudy,
            StartDate = dto.StartDate, EndDate = dto.EndDate, Description = dto.Description, ProfileId = 1
        };
        _db.Educations.Add(edu);
        await _db.SaveChangesAsync();
        return new EducationDto(edu.Id, edu.Institution, edu.Degree, edu.FieldOfStudy,
            edu.StartDate, edu.EndDate, edu.Description);
    }

    public async Task DeleteEducationAsync(int id)
    {
        var edu = await _db.Educations.FindAsync(id);
        if (edu != null) { _db.Educations.Remove(edu); await _db.SaveChangesAsync(); }
    }

    private static ProfileDto MapProfile(Profile p) => new(
        p.Id, p.FullName, p.Title, p.Bio, p.ProfileImageUrl, p.ResumeUrl,
        p.Email, p.Phone, p.Location, p.LinkedInUrl, p.GitHubUrl, p.TwitterUrl, p.WebsiteUrl,
        p.Skills.Select(s => new SkillDto(s.Id, s.Name, s.Category, s.Proficiency)).ToList(),
        p.Experiences.OrderByDescending(e => e.StartDate)
            .Select(e => new ExperienceDto(e.Id, e.Company, e.Position, e.Description, e.StartDate, e.EndDate, e.IsCurrent, e.Location)).ToList(),
        p.Educations.OrderByDescending(e => e.StartDate)
            .Select(e => new EducationDto(e.Id, e.Institution, e.Degree, e.FieldOfStudy, e.StartDate, e.EndDate, e.Description)).ToList()
    );
}

// ══════════════════════════════════════════════════════════
// Blog Service
// ══════════════════════════════════════════════════════════
public interface IBlogService
{
    Task<PagedResult<BlogPostListDto>> GetPostsAsync(int page, int pageSize, bool publishedOnly = true, string? tag = null);
    Task<BlogPostDto?> GetPostBySlugAsync(string slug);
    Task<BlogPostDto> CreatePostAsync(CreateBlogPostDto dto);
    Task<BlogPostDto> UpdatePostAsync(int id, UpdateBlogPostDto dto);
    Task DeletePostAsync(int id);
    Task UpdateCoverImageAsync(int id, string imageUrl);
}

public class BlogService : IBlogService
{
    private readonly PortfolioDbContext _db;
    public BlogService(PortfolioDbContext db) => _db = db;

    public async Task<PagedResult<BlogPostListDto>> GetPostsAsync(int page, int pageSize, bool publishedOnly = true, string? tag = null)
    {
        var query = _db.BlogPosts.AsQueryable();
        if (publishedOnly) query = query.Where(b => b.IsPublished);
        if (!string.IsNullOrWhiteSpace(tag)) query = query.Where(b => b.Tags != null && b.Tags.Contains(tag));

        var total = await query.CountAsync();
        var items = await query.OrderByDescending(b => b.CreatedAt)
            .Skip((page - 1) * pageSize).Take(pageSize)
            .Select(b => new BlogPostListDto(b.Id, b.Title, b.Slug, b.Excerpt, b.CoverImageUrl, b.Tags, b.IsPublished, b.ViewCount, b.CreatedAt))
            .ToListAsync();

        return new PagedResult<BlogPostListDto>(items, total, page, pageSize);
    }

    public async Task<BlogPostDto?> GetPostBySlugAsync(string slug)
    {
        var b = await _db.BlogPosts.FirstOrDefaultAsync(x => x.Slug == slug);
        if (b == null) return null;
        b.ViewCount++;
        await _db.SaveChangesAsync();
        return new BlogPostDto(b.Id, b.Title, b.Slug, b.Excerpt, b.Content, b.CoverImageUrl, b.Tags, b.IsPublished, b.ViewCount, b.CreatedAt, b.UpdatedAt);
    }

    public async Task<BlogPostDto> CreatePostAsync(CreateBlogPostDto dto)
    {
        var slug = GenerateSlug(dto.Title);
        var post = new BlogPost
        {
            Title = dto.Title, Slug = slug, Excerpt = dto.Excerpt, Content = dto.Content,
            Tags = dto.Tags, IsPublished = dto.IsPublished
        };
        _db.BlogPosts.Add(post);
        await _db.SaveChangesAsync();
        return new BlogPostDto(post.Id, post.Title, post.Slug, post.Excerpt, post.Content, post.CoverImageUrl, post.Tags, post.IsPublished, post.ViewCount, post.CreatedAt, post.UpdatedAt);
    }

    public async Task<BlogPostDto> UpdatePostAsync(int id, UpdateBlogPostDto dto)
    {
        var post = await _db.BlogPosts.FindAsync(id) ?? throw new Exception("Post not found");
        post.Title = dto.Title;
        post.Slug = GenerateSlug(dto.Title);
        post.Excerpt = dto.Excerpt;
        post.Content = dto.Content;
        post.Tags = dto.Tags;
        post.IsPublished = dto.IsPublished;
        post.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return new BlogPostDto(post.Id, post.Title, post.Slug, post.Excerpt, post.Content, post.CoverImageUrl, post.Tags, post.IsPublished, post.ViewCount, post.CreatedAt, post.UpdatedAt);
    }

    public async Task DeletePostAsync(int id)
    {
        var post = await _db.BlogPosts.FindAsync(id);
        if (post != null) { _db.BlogPosts.Remove(post); await _db.SaveChangesAsync(); }
    }

    public async Task UpdateCoverImageAsync(int id, string imageUrl)
    {
        var post = await _db.BlogPosts.FindAsync(id) ?? throw new Exception("Post not found");
        post.CoverImageUrl = imageUrl;
        await _db.SaveChangesAsync();
    }

    private static string GenerateSlug(string title) =>
        Regex.Replace(title.ToLower().Trim(), @"[^a-z0-9\s-]", "")
             .Replace(" ", "-")
             .Trim('-') + "-" + Guid.NewGuid().ToString()[..6];
}

// ══════════════════════════════════════════════════════════
// Project Service
// ══════════════════════════════════════════════════════════
public interface IProjectService
{
    Task<List<ProjectListDto>> GetProjectsAsync(string? category = null, bool? featured = null);
    Task<ProjectDto?> GetProjectAsync(int id);
    Task<ProjectDto> CreateProjectAsync(CreateProjectDto dto);
    Task<ProjectDto> UpdateProjectAsync(int id, CreateProjectDto dto);
    Task DeleteProjectAsync(int id);
    Task UpdateProjectImageAsync(int id, string imageUrl);
}

public class ProjectService : IProjectService
{
    private readonly PortfolioDbContext _db;
    public ProjectService(PortfolioDbContext db) => _db = db;

    public async Task<List<ProjectListDto>> GetProjectsAsync(string? category = null, bool? featured = null)
    {
        var query = _db.Projects.AsQueryable();
        if (!string.IsNullOrWhiteSpace(category)) query = query.Where(p => p.Category == category);
        if (featured.HasValue) query = query.Where(p => p.IsFeatured == featured.Value);

        return await query.OrderBy(p => p.SortOrder)
            .Select(p => new ProjectListDto(p.Id, p.Title, p.Description, p.ImageUrl, p.Technologies, p.Category, p.IsFeatured, p.SortOrder))
            .ToListAsync();
    }

    public async Task<ProjectDto?> GetProjectAsync(int id)
    {
        var p = await _db.Projects.Include(x => x.Images).FirstOrDefaultAsync(x => x.Id == id);
        if (p == null) return null;
        return new ProjectDto(p.Id, p.Title, p.Description, p.LongDescription, p.ImageUrl, p.LiveUrl, p.GitHubUrl,
            p.Technologies, p.Category, p.IsFeatured, p.SortOrder, p.CreatedAt,
            p.Images.OrderBy(i => i.SortOrder).Select(i => new ProjectImageDto(i.Id, i.ImageUrl, i.Caption, i.SortOrder)).ToList());
    }

    public async Task<ProjectDto> CreateProjectAsync(CreateProjectDto dto)
    {
        var project = new Project
        {
            Title = dto.Title, Description = dto.Description, LongDescription = dto.LongDescription,
            LiveUrl = dto.LiveUrl, GitHubUrl = dto.GitHubUrl, Technologies = dto.Technologies,
            Category = dto.Category, IsFeatured = dto.IsFeatured, SortOrder = dto.SortOrder
        };
        _db.Projects.Add(project);
        await _db.SaveChangesAsync();
        return new ProjectDto(project.Id, project.Title, project.Description, project.LongDescription, project.ImageUrl,
            project.LiveUrl, project.GitHubUrl, project.Technologies, project.Category, project.IsFeatured,
            project.SortOrder, project.CreatedAt, new List<ProjectImageDto>());
    }

    public async Task<ProjectDto> UpdateProjectAsync(int id, CreateProjectDto dto)
    {
        var p = await _db.Projects.Include(x => x.Images).FirstOrDefaultAsync(x => x.Id == id) ?? throw new Exception("Project not found");
        p.Title = dto.Title; p.Description = dto.Description; p.LongDescription = dto.LongDescription;
        p.LiveUrl = dto.LiveUrl; p.GitHubUrl = dto.GitHubUrl; p.Technologies = dto.Technologies;
        p.Category = dto.Category; p.IsFeatured = dto.IsFeatured; p.SortOrder = dto.SortOrder;
        await _db.SaveChangesAsync();
        return (await GetProjectAsync(id))!;
    }

    public async Task DeleteProjectAsync(int id)
    {
        var p = await _db.Projects.FindAsync(id);
        if (p != null) { _db.Projects.Remove(p); await _db.SaveChangesAsync(); }
    }

    public async Task UpdateProjectImageAsync(int id, string imageUrl)
    {
        var p = await _db.Projects.FindAsync(id) ?? throw new Exception("Project not found");
        p.ImageUrl = imageUrl;
        await _db.SaveChangesAsync();
    }
}

// ══════════════════════════════════════════════════════════
// File Storage Service
// ══════════════════════════════════════════════════════════
public interface IFileStorageService
{
    Task<string> SaveFileAsync(IFormFile file, string folder);
    void DeleteFile(string filePath);
}

public class FileStorageService : IFileStorageService
{
    private readonly IConfiguration _config;
    private readonly IWebHostEnvironment _env;

    public FileStorageService(IConfiguration config, IWebHostEnvironment env)
    {
        _config = config;
        _env = env;
    }

    public async Task<string> SaveFileAsync(IFormFile file, string folder)
    {
        var maxSize = _config.GetValue<int>("FileStorage:MaxFileSizeMB") * 1024 * 1024;
        if (file.Length > maxSize) throw new Exception($"File size exceeds {maxSize / (1024 * 1024)}MB limit");

        var ext = Path.GetExtension(file.FileName).ToLower();
        var allowed = _config.GetSection("FileStorage:AllowedExtensions").Get<string[]>() ?? Array.Empty<string>();
        if (!allowed.Contains(ext)) throw new Exception($"File type {ext} is not allowed");

        var uploadPath = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads", folder);
        Directory.CreateDirectory(uploadPath);

        var fileName = $"{Guid.NewGuid()}{ext}";
        var filePath = Path.Combine(uploadPath, fileName);

        using var stream = new FileStream(filePath, FileMode.Create);
        await file.CopyToAsync(stream);

        return $"/uploads/{folder}/{fileName}";
    }

    public void DeleteFile(string filePath)
    {
        var fullPath = Path.Combine(_env.WebRootPath ?? "wwwroot", filePath.TrimStart('/'));
        if (File.Exists(fullPath)) File.Delete(fullPath);
    }
}
