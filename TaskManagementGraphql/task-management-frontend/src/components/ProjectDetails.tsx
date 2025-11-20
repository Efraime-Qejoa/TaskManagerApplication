import React from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_PROJECT, UPDATE_TASK_STATUS } from "../graphql/queries";
import { Project } from "../types";

export const ProjectDetails: React.FC<{ id: string }> = ({ id }) => {
  const { data, loading, error, refetch } = useQuery<{ project: Project }>(GET_PROJECT, { variables: { id } });
  const [updateTaskStatus] = useMutation(UPDATE_TASK_STATUS);

  if (loading) return <p>Loading project</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data?.project) return <p>No project found</p>;

  const handleStatusChange = async (taskId: string, newStatus: string) => {
    await updateTaskStatus({ variables: { taskId, status: newStatus } });
    await refetch();
  };

  const project = data.project;

  return (
    <div>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <h3>Tasks</h3>
      {project.tasks.map(t => (
        <div key={t.id} style={{ borderBottom: "1px solid #ddd", padding: 5 }}>
          <strong>{t.title}</strong> ({t.status})
          <div>
            <select
              value={t.status}
              onChange={(e) => handleStatusChange(t.id, e.target.value)}
            >
              <option value="TODO">TODO</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};
