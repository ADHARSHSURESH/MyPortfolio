import React, { useState } from "react";

const Projects = () => {
  const [active, setActive] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Industrial Man Power And Resources Organization",
      image: "./man.png",
      tools: ["HTML", "CSS", "PHP"],
    },
    {
      id: 2,
      title: "Software Piracy Protection",
      image: "./sp.png",
      tools: ["HTML", "CSS", "JavaScript", "Java"],
    },
    {
      id: 3,
      title: "Portfolio",
      image: "./portfolio.png",
      tools: ["HTML", "CSS", "JavaScript","React"],
    },
  ];

  return (
    <section id="projects" className="bg-gray-950 text-white py-16 px-6">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Projects
      </h1>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setActive(project.id)}
            className={`cursor-pointer rounded-xl p-6 border transition duration-300
              ${
                active === project.id
                  ? "border-cyan-400 scale-105"
                  : "border-gray-700 hover:border-cyan-500"
              }
            `}
          >
            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            {/* Title */}
            <h2 className="text-lg font-semibold mb-2">
              {project.title}
            </h2>

            {/* Tools */}
            <p className="text-gray-400 mb-2">Tools Used:</p>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool, index) => (
                <span
                  key={index}
                  className="bg-gray-800 px-3 py-1 text-sm rounded-full"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
