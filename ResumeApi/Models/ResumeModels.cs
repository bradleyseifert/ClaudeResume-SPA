// Models/ResumeModels.cs
// DTOs that map to the JSON structure consumed by the React frontend.
// Extend these to add more sections (certifications, projects, etc.)

namespace ResumeApi.Models;

public record ResumeDto(
    string Summary,
    List<StatDto> TeamStats,
    List<JobDto> Jobs,
    List<SkillGroupDto> SkillGroups,
    EducationDto Education
);

public record StatDto(string Value, string Label);

public record JobDto(
    string Title,
    string Company,
    string Location,
    string Period,
    List<string> TeamAccomplishments,
    List<string> Responsibilities,
    List<string> Technologies
);

public record SkillGroupDto(string Category, List<string> Items);

public record EducationDto(string School, string Degree, string Graduated);
