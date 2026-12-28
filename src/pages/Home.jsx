function Home(){
    return(
        <section id="home" className="mt-50 flex flex-col gap-8 p-10 h-[65vh]">
            <div>
                 <h1 className="text-foreground">Hi, I'm Kishan Shri Vathsen</h1>
            </div>
            <div className="flex flex-col gap-4">
                <h2>Aspiring Java Full Stack Developer</h2>
                <p>Building practical web applications with a focus on backend development and problem-solving.</p>
            </div>
            <div className="flex gap-10">
                <a href="#projects" className="btn-primary">View Projects</a>
                <a href="#contact" className="btn-outline">Contact Me</a>
            </div>
        </section>
    );
}

export default Home