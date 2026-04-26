using Microsoft.EntityFrameworkCore;
using StudentRegistration.API.Models;

namespace StudentRegistration.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<State> States { get; set; }
    public DbSet<City> Cities { get; set; }
    public DbSet<Student> Students { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Prevent cascading deletes to maintain clean data constraints
        modelBuilder.Entity<State>()
            .HasMany(s => s.Cities)
            .WithOne(c => c.State)
            .HasForeignKey(c => c.StateId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<State>()
            .HasMany(s => s.Students)
            .WithOne(st => st.State)
            .HasForeignKey(st => st.StateId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<City>()
            .HasMany(c => c.Students)
            .WithOne(st => st.City)
            .HasForeignKey(st => st.CityId)
            .OnDelete(DeleteBehavior.Restrict);

        // Seed Data
        modelBuilder.Entity<State>().HasData(
            new State { Id = 1, Name = "Gujarat" },
            new State { Id = 2, Name = "Maharashtra" }
        );

        modelBuilder.Entity<City>().HasData(
            new City { Id = 1, Name = "Ahmedabad", StateId = 1 },
            new City { Id = 2, Name = "Surat", StateId = 1 },
            new City { Id = 3, Name = "Mumbai", StateId = 2 },
            new City { Id = 4, Name = "Pune", StateId = 2 }
        );
    }
}
