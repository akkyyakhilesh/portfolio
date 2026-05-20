using Microsoft.EntityFrameworkCore;
using PortfolioApi.Models;

namespace PortfolioApi.Data;

public class PortfolioDbContext : DbContext
{
    public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options) : base(options) { }

    public DbSet<Profile> Profiles => Set<Profile>();
    public DbSet<Skill> Skills => Set<Skill>();
    public DbSet<Experience> Experiences => Set<Experience>();
    public DbSet<Education> Educations => Set<Education>();
    public DbSet<BlogPost> BlogPosts => Set<BlogPost>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<ProjectImage> ProjectImages => Set<ProjectImage>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<GalleryPhoto> GalleryPhotos => Set<GalleryPhoto>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Blog Post - unique slug index
        modelBuilder.Entity<BlogPost>()
            .HasIndex(b => b.Slug)
            .IsUnique();

        modelBuilder.Entity<BlogPost>()
            .HasIndex(b => b.IsPublished);

        modelBuilder.Entity<BlogPost>()
            .HasIndex(b => b.CreatedAt);

        // Project - sort order
        modelBuilder.Entity<Project>()
            .HasIndex(p => p.IsFeatured);

        // Contact - read status
        modelBuilder.Entity<ContactMessage>()
            .HasIndex(c => c.IsRead);

        // Gallery - category
        modelBuilder.Entity<GalleryPhoto>()
            .HasIndex(g => g.Category);

        // Seed default profile
        modelBuilder.Entity<Profile>().HasData(new Profile
        {
            Id = 1,
            FullName = "Your Name",
            Title = "Full Stack Developer",
            Bio = "Welcome to my portfolio. I am a passionate developer building modern web applications.",
            Email = "hello@example.com",
            Location = "Bengaluru, India",
            UpdatedAt = DateTime.UtcNow
        });
    }
}
