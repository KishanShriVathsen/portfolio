import SaaS from "../assets/Project_management-SaaS.png";
import Crypto from "../assets/Crypto_Tracker.png";
import { GitHubCalendar } from "react-github-calendar";
function Projects() {

    const projects = [
        {
            title: "Project Management SaaS",
            description:
                "A project management application to organize projects, manage tasks, collaborate with team members, and track progress through dashboards and reports.",
            technologies: [
                "React",
                "JavaScript",
                "Tailwind CSS",
                "Supabase",
                "PostgreSQL",
                "Gemini API",
                "Recharts"
            ],
            image:SaaS,
            github: "https://github.com/KishanShriVathsen/Project-Management-SaaS",
            live: "https://project-management-saas-gamma.vercel.app"
        },
        {
            title: "Crypto Tracker",
            description:
                "A cryptocurrency tracking application displaying market prices, interactive charts, coin details, and multiple currency options.",
            technologies: [
                "React",
                "JavaScript",
                "Tailwind CSS",
                "CoinGecko API",
                "Recharts"
            ],
            image:Crypto,
            github: "https://github.com/KishanShriVathsen/crypto-tracker",
            live: "https://crypto-tracker-xi-lemon.vercel.app"
        }
    ];

    return (
        <>
        
            <section id="projects" className="section container-custom">

                {/* Section Heading */}
                <div className="border-b border-accent pb-6 mb-10">
                    <p className="text-foreground text-sm font-medium mb-3">
                        MY WORK
                    </p>

                    <h2 className="section-title">
                        Featured Projects
                    </h2>

                    <p className="text-foreground mt-3 max-w-2xl">
                        A selection of projects I've built while exploring
                        web development and solving practical problems.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {projects.map((project) => (
                        <article
                            key={project.title}
                            className="card flex flex-col gap-5"
                        >

                            {/* Project Image */}
                            <div className="overflow-hidden rounded-xl">
                                <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" className="w-full  object-cover"/>
                            </div>

                            {/* Project Details */}
                            <div className="flex flex-col gap-4">

                                <h3 className="text-heading">
                                    {project.title}
                                </h3>

                                <p className="text-foreground leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="skill-tag"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Project Links */}
                                <div className="flex flex-wrap gap-4 mt-2">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-outline"
                                    >
                                        GitHub
                                    </a>

                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary"
                                    >
                                        Live Demo
                                    </a>

                                </div>

                            </div>

                        </article>
                    ))}

                </div>

            </section>
            <section id="github" className="section container-custom">

            <div className="border-b border-accent pb-6 mb-10">
                <p className="text-foreground text-sm font-medium mb-3">GITHUB ACTIVITY</p>

                <h2 className="section-title">My Contributions</h2>

                <p className="text-foreground mt-3 max-w-2xl">A look at my coding activity and contributions on GitHub.</p>
            </div>

            <div className="bg-black p-5 rounded-2xl overflow-x-auto">
                <div className="min-w-max overflow-y-auto">
                    <GitHubCalendar username="KishanShriVathsen" blockSize={window.innerWidth<640 ? 8:15}/>
                </div>
            </div>

            <div className="mt-6">
                <a href="https://github.com/KishanShriVathsen" target="_blank" rel="noopener noreferrer" className="btn-outline" > View GitHub Profile </a>
            </div>

        </section>
        </>
    );
}

export default Projects;
