// Controllers/ResumeController.cs
// Serves resume data as JSON to the React frontend.
// In a real deployment, you could load this from a database or CMS instead
// of the static data below — just swap out the GetResumeData() method.

using Microsoft.AspNetCore.Mvc;
using ResumeApi.Models;

namespace ResumeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ResumeController : ControllerBase
{
    private readonly ILogger<ResumeController> _logger;

    public ResumeController(ILogger<ResumeController> logger)
    {
        _logger = logger;
    }

    /// <summary>
    /// Returns the full resume payload for the SPA.
    /// GET /api/resume
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<ResumeDto>> GetResume()
    {
        try
        {
            // Simulate async work (replace with DB/CMS call as needed)
            await Task.CompletedTask;

            var resume = GetResumeData();
            return Ok(resume);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to load resume data");
            return StatusCode(500, new { error = "Unable to load resume data." });
        }
    }

    // -----------------------------------------------------------------------
    // Static resume data — replace with a repository / DB query as needed
    // -----------------------------------------------------------------------
    private static ResumeDto GetResumeData() => new(
        Summary: "Senior Software Engineer with 20 years of experience on enterprise software teams, " +
                 "focused on long-term, pragmatic solutions in .NET ecosystems. Experienced across the stack " +
                 "in agile environments, with a track record of understanding and streamlining business processes, " +
                 "stabilizing legacy systems, integrating new data sources, and improving team practices. " +
                 "Regularly relied upon to help drive projects from requirements gathering through implementation " +
                 "and post-production support. Extensive experience filling team gaps to provide stability and transparency.",

        TeamStats:
        [
            new("20",  "Years on established enterprise software teams"),
            new("~30", "Engineers in cross-team meetings facilitated weekly"),
            new("2",   "Major companies served — 10 years each"),
            new("∞",   "Gaps filled to keep teams stable and moving"),
        ],

        Jobs:
        [
            new(
                Title:    ".NET Senior Software Engineer",
                Company:  "Optum",
                Location: "Minnetonka, MN",
                Period:   "March 2016 – January 2026",
                TeamAccomplishments:
                [
                    "Assumed facilitation of weekly cross-team meetings (~30 engineers) to surface risks, coordinate dependencies, and track systemic health",
                    "Developed a data-processing API with extensive mocked unit tests to unblock and stabilize a Scrum team under schedule pressure",
                    "Recognized by peers for improving clarity in complex projects and discussions, leading to smoother delivery and less misalignment",
                    "Designed and implemented a proof-of-concept ETL engine and configuration model that became a platform for future data feed integrations",
                    "Set up an MKDocs documentation microsite backed by Markdown in GitHub, streamlining team knowledge transfer via Pandoc migration",
                ],
                Responsibilities:
                [
                    "Led knowledge transfer on business processes and system behavior for other engineers",
                    "Provided ad-hoc business support: code analysis, debugging, data queries, data setup, and documentation",
                    "Coordinated with neighboring teams on design, timelines, and expectations as liaison for shared projects",
                    "Supported work intake, prioritization, and solution shaping for Scrum teams; reviewed pull requests for quality and alignment",
                    "Extended and refactored existing codebases from small enhancements to substantial new features while maintaining reliability",
                ],
                Technologies: ["C#", "SQL Server", "ASP.NET", "React", "GitHub", "GitHub Copilot", "SSIS", "JSON", "XML", "Postman", "TFS", "Business Objects"]
            ),
            new(
                Title:    "Senior Software Engineer",
                Company:  "Thomson Reuters",
                Location: "Eagan, MN",
                Period:   "June 2006 – March 2016",
                TeamAccomplishments:
                [
                    "Identified and implemented a fix for a complex year-end process that prevented major revenue loss — recognized by the company CTO",
                    "Built a stand-alone web application ahead of formal requirements to enable rapid completion once details were finalized",
                    "Implemented a new compensation workflow in accounting software despite initial belief the platform couldn't support it",
                    "Learned and applied multiple new technologies to better support accounting and other business teams",
                ],
                Responsibilities:
                [
                    "Supported several business teams across applications, managing requirements and delivering self-directed work",
                    "Regularly met with business stakeholders to refine backlogs and align technical solutions with financial and operational goals",
                    "Collaborated with developers to resolve frequent version management conflicts",
                    "Provided 24/7 on-call support across multiple applications, including incident response and follow-up fixes",
                ],
                Technologies: ["C#", "SAP ABAP", "PL/SQL", "Informatica", "IIS", "TFS"]
            ),
        ],

        SkillGroups:
        [
            new("Languages",              ["C#", "SAP ABAP", "PL/SQL", "T-SQL"]),
            new("Frameworks & Platforms", [".NET", "ASP.NET", "React", "IIS", "SSIS", "Informatica"]),
            new("Data & Integration",     ["SQL Server", "JSON", "XML", "ETL", "Business Objects"]),
            new("Tools",                  ["GitHub", "GitHub Copilot", "TFS", "Postman", "MKDocs", "Pandoc"]),
            new("Practices",              ["Agile/Scrum", "Code Review", "Production Support", "Knowledge Transfer", "Cross-team Coordination", "Backlog Refinement"]),
        ],

        Education: new(
            School:    "North Dakota State University",
            Degree:    "Bachelor of Science in Computer Science",
            Graduated: "Graduated May 2006"
        )
    );
}
