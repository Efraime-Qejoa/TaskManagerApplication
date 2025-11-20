using Microsoft.AspNetCore.Mvc;
using TaskManagementAPI.Core.Entities;
using TaskManagementAPI.Core.Interfaces;
using TaskManagementAPI.Core.DTOs;

namespace TaskManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly ILogger<TasksController> _logger;
        private readonly IRepository<TaskEntity> _taskRepository;

        public TasksController(IRepository<TaskEntity> repository, ILogger<TasksController> logger)
        {
            _taskRepository = repository;
            _logger = logger;
        }

        // POST: api/tasks
        [HttpPost]
        public async Task<IActionResult> CreateTask([FromBody] TaskCreateDto dto)
        {

            var task = new TaskEntity
            {
                Id = Guid.NewGuid(),
                Title = dto.Title,
                Description = dto.Description,
                Status = dto.Status,
                ProjectId = dto.ProjectId,
                AssignedToId = dto.AssignedToId,
                DueDate = dto.DueDate,
                CreatedDate = DateTime.UtcNow
            };

            await _taskRepository.AddAsync(task);
            _logger.LogInformation("Task {TaskId} created successfully.", task.Id);

            return CreatedAtAction(null, new { id = task.Id }, task);
        }

        // PUT: api/tasks/{id} - Update task status
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTaskStatus(Guid id, [FromBody] TaskUpdateDto dto)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task == null)
            {
                _logger.LogWarning("Task {TaskId} not found.", id);
                return NotFound();
            }

            task.Status = dto.Status;
            await _taskRepository.UpdateAsync(task);

            _logger.LogInformation("Task {TaskId} status updated to {Status}.", id, dto.Status);
            return NoContent();
        }

        // GET: api/tasks/overdue
        [HttpGet("overdue")]
        public async Task<IActionResult> GetOverdueTasks()
        {

            var tasks = await _taskRepository.GetAllAsync();
            var overdueTasks = tasks
                .Where(t => t.DueDate < DateTime.UtcNow && !t.Status.Equals("Completed", StringComparison.OrdinalIgnoreCase))
                .Select(t => new TaskReadDto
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

            _logger.LogInformation("Found {Count} overdue tasks.", overdueTasks.Count());
            return Ok(overdueTasks);
        }
    }
}
