using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManagementAPI.Core.Entities
{
    public class TaskEntity
    {
        [Key]
        public Guid Id { get; set; }
        public string Title { get; set; }
        public string? Description { get; set; }
        public string Status { get; set; }
        public Guid ProjectId { get; set; }
        public Guid? AssignedToId { get; set; }
        public DateTime DueDate { get; set; }
        public DateTime CreatedDate { get; set; }

        [ForeignKey("ProjectId")]
        public ProjectEntity? Project { get; set; }

        [ForeignKey("AssignedToId")]
        public UserEntity? AssignedTo { get; set; }
    }
}
