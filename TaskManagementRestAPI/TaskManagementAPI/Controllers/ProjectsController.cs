using Microsoft.AspNetCore.Mvc;
using TaskManagementAPI.Core.Entities;
using TaskManagementAPI.Core.Interfaces;
using TaskManagementAPI.Core.DTOs;

namespace TaskManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjectsController : ControllerBase
    {
        private readonly ILogger<ProjectsController> _logger;
        private readonly IRepository<ProjectEntity> _projectRepository;
        private readonly IRepository<TaskEntity> _taskRepository;

        public ProjectsController(
            IRepository<ProjectEntity> projectRepository,
            IRepository<TaskEntity> taskRepository,
            ILogger<ProjectsController> logger)
        {
            _projectRepository = projectRepository;
            _taskRepository = taskRepository;
            _logger = logger;
        }

        // POST: api/projects
        [HttpPost]
        public async Task<IActionResult> CreateProject([FromBody] ProjectCreateDto dto)
        {

            var project = new ProjectEntity
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Description = dto.Description,
                OwnerId = dto.OwnerId,
                CreatedAt = DateTime.UtcNow
            };

            await _projectRepository.AddAsync(project);

            _logger.LogInformation("Project {ProjectId} created successfully.", project.Id);
            return CreatedAtAction(nameof(GetProjectTasks), new { id = project.Id }, project);
        }

        // GET: api/projects/{id}/tasks?status=Open&assignedToId=guid
        [HttpGet("{id}/tasks")]
        public async Task<IActionResult> GetProjectTasks(
            Guid id,
            [FromQuery] string? status,
            [FromQuery] Guid? assignedToId)
        {

            var tasks = await _taskRepository.GetAllAsync();
            var filteredTasks = tasks.Where(t => t.ProjectId == id);

            if (!string.IsNullOrEmpty(status))
                filteredTasks = filteredTasks.Where(t => t.Status.Equals(status, StringComparison.OrdinalIgnoreCase));

            if (assignedToId.HasValue)
                filteredTasks = filteredTasks.Where(t => t.AssignedToId == assignedToId);

            var result = filteredTasks.Select(t => new TaskReadDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                Status = t.Status,
                ProjectId = t.ProjectId,
                AssignedToId = t.AssignedToId,
                DueDate = t.DueDate,
                CreatedDate = t.CreatedDate
            });

            _logger.LogInformation("Retrieved {Count} tasks for project {ProjectId}", result.Count(), id);
            return Ok(result);
        }
    }
}
