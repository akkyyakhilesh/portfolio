using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PortfolioApi.Models;

// ── Profile ──────────────────────────────────────────────
public class Profile
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string FullName { get; set; } = string.Empty;

    [MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string Bio { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? ProfileImageUrl { get; set; }

    [MaxLength(500)]
    public string? ResumeUrl { get; set; }

    [MaxLength(100)]
    public string? Email { get; set; }

    [MaxLength(100)]
    public string? Phone { get; set; }

    [MaxLength(200)]
    public string? Location { get; set; }

    [MaxLength(300)]
    public string? LinkedInUrl { get; set; }

    [MaxLength(300)]
    public string? GitHubUrl { get; set; }

    [MaxLength(300)]
    public string? TwitterUrl { get; set; }

    [MaxLength(300)]
    public string? WebsiteUrl { get; set; }

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Navigation
    public ICollection<Skill> Skills { get; set; } = new List<Skill>();
    public ICollection<Experience> Experiences { get; set; } = new List<Experience>();
    public ICollection<Education> Educations { get; set; } = new List<Education>();
}

// ── Skill ────────────────────────────────────────────────
public class Skill
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(50)]
    public string Category { get; set; } = string.Empty; // "Frontend", "Backend", "DevOps", etc.

    public int Proficiency { get; set; } // 1-100

    public int ProfileId { get; set; }

    [ForeignKey("ProfileId")]
    public Profile? Profile { get; set; }
}

// ── Experience ───────────────────────────────────────────
public class Experience
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(150)]
    public string Company { get; set; } = string.Empty;

    [Required, MaxLength(150)]
    public string Position { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string? Description { get; set; }

    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public bool IsCurrent { get; set; }

    [MaxLength(200)]
    public string? Location { get; set; }

    public int ProfileId { get; set; }

    [ForeignKey("ProfileId")]
    public Profile? Profile { get; set; }
}

// ── Education ────────────────────────────────────────────
public class Education
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string Institution { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    public string Degree { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? FieldOfStudy { get; set; }

    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }

    [MaxLength(500)]
    public string? Description { get; set; }

    public int ProfileId { get; set; }

    [ForeignKey("ProfileId")]
    public Profile? Profile { get; set; }
}

// ── Blog Post ────────────────────────────────────────────
public class BlogPost
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(300)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(500)]
    public string Slug { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Excerpt { get; set; }

    [Required]
    public string Content { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? CoverImageUrl { get; set; }

    [MaxLength(200)]
    public string? Tags { get; set; } // Comma-separated

    public bool IsPublished { get; set; }
    public int ViewCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

// ── Project ──────────────────────────────────────────────
public class Project
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }

    [MaxLength(2000)]
    public string? LongDescription { get; set; }

    [MaxLength(500)]
    public string? ImageUrl { get; set; }

    [MaxLength(300)]
    public string? LiveUrl { get; set; }

    [MaxLength(300)]
    public string? GitHubUrl { get; set; }

    [MaxLength(300)]
    public string? Technologies { get; set; } // Comma-separated

    [MaxLength(50)]
    public string Category { get; set; } = string.Empty; // "Web", "Mobile", "API", etc.

    public bool IsFeatured { get; set; }
    public int SortOrder { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<ProjectImage> Images { get; set; } = new List<ProjectImage>();
}

// ── Project Image ────────────────────────────────────────
public class ProjectImage
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(500)]
    public string ImageUrl { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Caption { get; set; }

    public int SortOrder { get; set; }

    public int ProjectId { get; set; }

    [ForeignKey("ProjectId")]
    public Project? Project { get; set; }
}

// ── Contact Message ──────────────────────────────────────
public class ContactMessage
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Subject { get; set; }

    [Required, MaxLength(2000)]
    public string Message { get; set; } = string.Empty;

    public bool IsRead { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

// ── Gallery Photo ────────────────────────────────────────
public class GalleryPhoto
{
    [Key]
    public int Id { get; set; }

    [Required, MaxLength(500)]
    public string ImageUrl { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Title { get; set; }

    [MaxLength(500)]
    public string? Description { get; set; }

    [MaxLength(100)]
    public string? Category { get; set; } // "Personal", "Travel", "Events", etc.

    public int SortOrder { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
