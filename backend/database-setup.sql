-- ══════════════════════════════════════════════════════════
-- Portfolio Database Setup Script for SQL Server
-- Run this in SSMS or sqlcmd to create the database & tables
-- ══════════════════════════════════════════════════════════

-- Create Database
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'PortfolioDB')
BEGIN
    CREATE DATABASE PortfolioDB;
END
GO

USE PortfolioDB;
GO

-- ── Profile ──────────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Profiles')
CREATE TABLE Profiles (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    FullName        NVARCHAR(100)   NOT NULL,
    Title           NVARCHAR(150)   NOT NULL DEFAULT '',
    Bio             NVARCHAR(2000)  NOT NULL DEFAULT '',
    ProfileImageUrl NVARCHAR(500)   NULL,
    ResumeUrl       NVARCHAR(500)   NULL,
    Email           NVARCHAR(100)   NULL,
    Phone           NVARCHAR(100)   NULL,
    Location        NVARCHAR(200)   NULL,
    LinkedInUrl     NVARCHAR(300)   NULL,
    GitHubUrl       NVARCHAR(300)   NULL,
    TwitterUrl      NVARCHAR(300)   NULL,
    WebsiteUrl      NVARCHAR(300)   NULL,
    UpdatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

-- ── Skills ───────────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Skills')
CREATE TABLE Skills (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    Name        NVARCHAR(100)   NOT NULL,
    Category    NVARCHAR(50)    NOT NULL DEFAULT '',
    Proficiency INT             NOT NULL DEFAULT 50,
    ProfileId   INT             NOT NULL,
    FOREIGN KEY (ProfileId) REFERENCES Profiles(Id) ON DELETE CASCADE
);
GO

-- ── Experiences ──────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Experiences')
CREATE TABLE Experiences (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    Company     NVARCHAR(150)   NOT NULL,
    Position    NVARCHAR(150)   NOT NULL,
    Description NVARCHAR(1000)  NULL,
    StartDate   DATETIME2       NOT NULL,
    EndDate     DATETIME2       NULL,
    IsCurrent   BIT             NOT NULL DEFAULT 0,
    Location    NVARCHAR(200)   NULL,
    ProfileId   INT             NOT NULL,
    FOREIGN KEY (ProfileId) REFERENCES Profiles(Id) ON DELETE CASCADE
);
GO

-- ── Educations ───────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Educations')
CREATE TABLE Educations (
    Id           INT IDENTITY(1,1) PRIMARY KEY,
    Institution  NVARCHAR(200)  NOT NULL,
    Degree       NVARCHAR(200)  NOT NULL,
    FieldOfStudy NVARCHAR(200)  NULL,
    StartDate    DATETIME2      NOT NULL,
    EndDate      DATETIME2      NULL,
    Description  NVARCHAR(500)  NULL,
    ProfileId    INT            NOT NULL,
    FOREIGN KEY (ProfileId) REFERENCES Profiles(Id) ON DELETE CASCADE
);
GO

-- ── Blog Posts ───────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BlogPosts')
CREATE TABLE BlogPosts (
    Id            INT IDENTITY(1,1) PRIMARY KEY,
    Title         NVARCHAR(300)   NOT NULL,
    Slug          NVARCHAR(500)   NOT NULL,
    Excerpt       NVARCHAR(500)   NULL,
    Content       NVARCHAR(MAX)   NOT NULL,
    CoverImageUrl NVARCHAR(500)   NULL,
    Tags          NVARCHAR(200)   NULL,
    IsPublished   BIT             NOT NULL DEFAULT 0,
    ViewCount     INT             NOT NULL DEFAULT 0,
    CreatedAt     DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt     DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

CREATE UNIQUE INDEX IX_BlogPosts_Slug ON BlogPosts(Slug);
CREATE INDEX IX_BlogPosts_IsPublished ON BlogPosts(IsPublished);
CREATE INDEX IX_BlogPosts_CreatedAt ON BlogPosts(CreatedAt DESC);
GO

-- ── Projects ─────────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Projects')
CREATE TABLE Projects (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    Title           NVARCHAR(200)   NOT NULL,
    Description     NVARCHAR(500)   NULL,
    LongDescription NVARCHAR(2000)  NULL,
    ImageUrl        NVARCHAR(500)   NULL,
    LiveUrl         NVARCHAR(300)   NULL,
    GitHubUrl       NVARCHAR(300)   NULL,
    Technologies    NVARCHAR(300)   NULL,
    Category        NVARCHAR(50)    NOT NULL DEFAULT '',
    IsFeatured      BIT             NOT NULL DEFAULT 0,
    SortOrder       INT             NOT NULL DEFAULT 0,
    CreatedAt       DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

CREATE INDEX IX_Projects_IsFeatured ON Projects(IsFeatured);
GO

-- ── Project Images ───────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ProjectImages')
CREATE TABLE ProjectImages (
    Id        INT IDENTITY(1,1) PRIMARY KEY,
    ImageUrl  NVARCHAR(500)  NOT NULL,
    Caption   NVARCHAR(200)  NULL,
    SortOrder INT            NOT NULL DEFAULT 0,
    ProjectId INT            NOT NULL,
    FOREIGN KEY (ProjectId) REFERENCES Projects(Id) ON DELETE CASCADE
);
GO

-- ── Contact Messages ─────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ContactMessages')
CREATE TABLE ContactMessages (
    Id        INT IDENTITY(1,1) PRIMARY KEY,
    Name      NVARCHAR(100)   NOT NULL,
    Email     NVARCHAR(150)   NOT NULL,
    Subject   NVARCHAR(200)   NULL,
    Message   NVARCHAR(2000)  NOT NULL,
    IsRead    BIT             NOT NULL DEFAULT 0,
    CreatedAt DATETIME2       NOT NULL DEFAULT GETUTCDATE()
);
GO

CREATE INDEX IX_ContactMessages_IsRead ON ContactMessages(IsRead);
GO

-- ── Gallery Photos ───────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'GalleryPhotos')
CREATE TABLE GalleryPhotos (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    ImageUrl    NVARCHAR(500)  NOT NULL,
    Title       NVARCHAR(200)  NULL,
    Description NVARCHAR(500)  NULL,
    Category    NVARCHAR(100)  NULL,
    SortOrder   INT            NOT NULL DEFAULT 0,
    CreatedAt   DATETIME2      NOT NULL DEFAULT GETUTCDATE()
);
GO

CREATE INDEX IX_GalleryPhotos_Category ON GalleryPhotos(Category);
GO

-- ── Seed Default Profile ─────────────────────────────────
IF NOT EXISTS (SELECT * FROM Profiles WHERE Id = 1)
BEGIN
    SET IDENTITY_INSERT Profiles ON;
    INSERT INTO Profiles (Id, FullName, Title, Bio, Email, Location, UpdatedAt)
    VALUES (1, 'Your Name', 'Full Stack Developer',
            'Welcome to my portfolio. I am a passionate developer building modern web applications.',
            'hello@example.com', 'Bengaluru, India', GETUTCDATE());
    SET IDENTITY_INSERT Profiles OFF;
END
GO

PRINT 'Portfolio database setup complete!';
GO
