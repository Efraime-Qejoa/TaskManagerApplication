import React, { useState } from "react";
import { ApolloProvider } from "@apollo/client";
import { client } from "./apollo/client";
import { ProjectList } from "./components/ProjectList";
import { ProjectDetails } from "./components/ProjectDetails";

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <ApolloProvider client={client}>
      <div style={{ padding: 20 }}>
        <h1>Task Management Dashboard</h1>
        {selectedProject ? (
          <>
            <button onClick={() => setSelectedProject(null)}>Back</button>
            <ProjectDetails id={selectedProject} />
          </>
        ) : (
          <ProjectList onSelect={setSelectedProject} />
        )}
      </div>
    </ApolloProvider>
  );
};

export default App;
