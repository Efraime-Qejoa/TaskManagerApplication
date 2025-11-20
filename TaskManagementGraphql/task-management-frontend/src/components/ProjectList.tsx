import React from "react";
import { useQuery } from "@apollo/client";
import { GET_PROJECTS } from "../graphql/queries";
import { Project } from "../types";

export const ProjectList: React.FC<{ onSelect: (id: string) => void }> = ({ onSelect }) => {
  const { data, loading, error } = useQuery<{ projects: Project[] }>(GET_PROJECTS);

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Projects</h2>
      {data?.projects.map(p => (
        <div
          key={p.id}
          onClick={() => onSelect(p.id)}
          style={{
            border: "1px solid #ccc",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>Tasks: {p.taskStats.total}, Completed: {p.taskStats.completed}</p>
        </div>
      ))}
    </div>
  );
};
