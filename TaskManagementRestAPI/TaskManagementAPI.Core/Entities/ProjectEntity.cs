using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManagementAPI.Core.Entities
{
    public class ProjectEntity
    {
        [Key]
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string? Description { get; set; }
        [Required]
        public Guid OwnerId { get; set; }
        public DateTime CreatedAt { get; set; }

        [ForeignKey("OwnerId")]
        public UserEntity? Owner { get; set; }
        public ICollection<TaskEntity> Tasks { get; set; } = new List<TaskEntity>();
    }
}
