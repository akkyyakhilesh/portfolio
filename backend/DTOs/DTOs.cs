namespace PortfolioApi.DTOs;

// ── Profile ──────────────────────────────────────────────
public record ProfileDto(
    int Id, string FullName, string Title, string Bio,
    string? ProfileImageUrl, string? ResumeUrl,
    string? Email, string? Phone, string? Location,
    string? LinkedInUrl, string? GitHubUrl, string? TwitterUrl, string? WebsiteUrl,
    List<SkillDto> Skills, List<ExperienceDto> Experiences, List<EducationDto> Educations
);

public record UpdateProfileDto(
    string FullName, string Title, string Bio,
    string? Email, string? Phone, string? Location,
    string? LinkedInUrl, string? GitHubUrl, string? TwitterUrl, string? WebsiteUrl
);

public record SkillDto(int Id, string Name, string Category, int Proficiency);
public record CreateSkillDto(string Name, string Category, int Proficiency);

public record ExperienceDto(
    int Id, string Company, string Position, string? Description,
    DateTime StartDate, DateTime? EndDate, bool IsCurrent, string? Location
);

public record CreateExperienceDto(
    string Company, string Position, string? Description,
    DateTime StartDate, DateTime? EndDate, bool IsCurrent, string? Location
);

public record EducationDto(
    int Id, string Institution, string Degree, string? FieldOfStudy,
    DateTime StartDate, DateTime? EndDate, string? Description
);

public record CreateEducationDto(
    string Institution, string Degree, string? FieldOfStudy,
    DateTime StartDate, DateTime? EndDate, string? Description
);

// ── Blog ─────────────────────────────────────────────────
public record BlogPostDto(
    int Id, string Title, string Slug, string? Excerpt, string Content,
    string? CoverImageUrl, string? Tags, bool IsPublished,
    int ViewCount, DateTime CreatedAt, DateTime UpdatedAt
);

public record BlogPostListDto(
    int Id, string Title, string Slug, string? Excerpt,
    string? CoverImageUrl, string? Tags, bool IsPublished,
    int ViewCount, DateTime CreatedAt
);

public record CreateBlogPostDto(
    string Title, string? Excerpt, string Content,
    string? Tags, bool IsPublished
);

public record UpdateBlogPostDto(
    string Title, string? Excerpt, string Content,
    string? Tags, bool IsPublished
);

// ── Project ──────────────────────────────────────────────
public record ProjectDto(
    int Id, string Title, string? Description, string? LongDescription,
    string? ImageUrl, string? LiveUrl, string? GitHubUrl,
    string? Technologies, string Category, bool IsFeatured,
    int SortOrder, DateTime CreatedAt, List<ProjectImageDto> Images
);

public record ProjectListDto(
    int Id, string Title, string? Description,
    string? ImageUrl, string? Technologies, string Category,
    bool IsFeatured, int SortOrder
);

public record CreateProjectDto(
    string Title, string? Description, string? LongDescription,
    string? LiveUrl, string? GitHubUrl, string? Technologies,
    string Category, bool IsFeatured, int SortOrder
);

public record ProjectImageDto(int Id, string ImageUrl, string? Caption, int SortOrder);

// ── Contact ──────────────────────────────────────────────
public record ContactMessageDto(
    int Id, string Name, string Email, string? Subject,
    string Message, bool IsRead, DateTime CreatedAt
);

public record CreateContactMessageDto(
    string Name, string Email, string? Subject, string Message
);

// ── Gallery ──────────────────────────────────────────────
public record GalleryPhotoDto(
    int Id, string ImageUrl, string? Title, string? Description,
    string? Category, int SortOrder, DateTime CreatedAt
);

public record CreateGalleryPhotoDto(
    string? Title, string? Description, string? Category, int SortOrder
);

// ── Paged Result ─────────────────────────────────────────
public record PagedResult<T>(
    List<T> Items, int TotalCount, int Page, int PageSize
);
