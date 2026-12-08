
import React from "react";
import "./Work.css";

const Work = () => {
    const technologies = [
        {
            title: "Frontend",
            count: "08",
            skills: [
                { name: "JavaScript" },
                { name: "TypeScript" },
                { name: "React" },
                { name: "HTML5" },
                { name: "CSS3" },
                { name: "Sass" },
                { name: "Redux Toolkit" },
                { name: "React Query" },
            ],
        },
        {
            title: "Backend",
            count: "05",
            skills: [
                { name: "Node.js" },
                { name: "Express.js" },
                { name: "REST API" },
                { name: "JWT Authentication" },
                { name: "Swagger" },
            ],
        },
        {
            title: "Database",
            count: "03",
            skills: [
                { name: "MongoDB" },
                { name: "PostgreSQL" },
                { name: "Firebase" },
            ],
        },
        {
            title: "Tools",
            count: "05",
            skills: [
                { name: "Git" },
                { name: "GitHub" },
                { name: "VS Code" },
                { name: "Postman" },
                { name: "Figma" },
            ],
        },
    ];

    return (
        <section id="work">
            <div className="work-container">

                <div className="work-head">
                    <span>02 / MY TOOLKIT</span>
                    <h1>Technologies I Work With</h1>
                </div>

                <div className="work-grid">
                    {technologies.map((tech, index) => (
                        <div className="work-card" key={tech.title}>

                            <div className="work-intro">
                                <h3>{tech.title}</h3>
                                <p>{tech.count}</p>
                            </div>

                            <div className="work-skills">
                                {tech.skills.map((skill) => (
                                    <div className="skill-item" key={skill.name}>
                                        <span>{skill.name}</span>
                                    </div>
                                ))}
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Work;
