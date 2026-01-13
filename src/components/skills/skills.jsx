import React, { useState } from "react";

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const skills = [
    { name: "HTML", level: 100 },
    { name: "CSS", level: 100 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 5 },
    { name: "Java", level: 100 },
    { name: "Spring Boot", level: 70 },
  ];

  return ( 
    <section id="skills" className="bg-gray-950 text-white py-16 px-6">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Skills
      </h1>

      {/* Skills Grid */}
      <div className="max-w-5xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <div
            key={index}
            onClick={() => setActiveSkill(skill.name)}
            className={`p-6 rounded-xl border cursor-pointer transition duration-300
              ${
                activeSkill === skill.name
                  ? "border-cyan-400 scale-105"
                  : "border-gray-700 hover:border-cyan-500"
              }
            `}
          >
            {/* Skill Name */}
            <h2 className="text-xl font-semibold mb-3">
              {skill.name}
            </h2>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-cyan-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>

            {/* Percentage */}
            <p className="text-sm text-gray-400 mt-2">
              Proficiency: {skill.level}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
