function Skills() {
    const skillCategories = [
        {
            title: "Programming Languages",
            skills: ["JavaScript", "Java (Core Java)"]
        },
        {
            title: "Frontend Development",
            skills: ["HTML5", "CSS3", "React", "Tailwind CSS", "React Router"]
        },
        {
            title: "Backend & APIs",
            skills: ["Supabase", "REST API Integration"]
        },
        {
            title: "Database",
            skills: ["PostgreSQL (via Supabase)","SQL/MySQL (Learning)"]
        },
        {
            title: "Tools & Platforms",
            skills: ["Git", "GitHub", "VS Code", "Vite", "Vercel", "Recharts"]
        }
    ];

    return (
        <section id="skills" className="section container-custom">

            <div className="border-b border-accent pb-6 mb-10   ">
                <p className="text-foreground text-sm font-medium mb-3">MY TECH STACK</p>

                <h2 className="section-title">Technical Skills</h2>

                <p className="text-foreground mt-3 max-w-2xl">Technologies and tools I use to build web applications and develop my software engineering skills.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {skillCategories.map((category, index) => (
                    <div key={category.title} className={`card ${index === skillCategories.length - 1 ? "md:col-span-2":""}`} >
                        <h3 className="text-heading mb-5"> {category.title} </h3>

                        <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill) => (
                                <span key={skill} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}

            </div>

        </section>
    );
}

export default Skills;
