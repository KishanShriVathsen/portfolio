function About() {
    return (
        <section id="about" className="section container-custom">
            <div className="flex flex-col gap-10">

                {/* Section Heading */}
                <div className="text-center">
                    <p className="text-foreground text-sm mb-3">
                        GET TO KNOW ME
                    </p>
                    <h2 className="section-title">
                        About Me
                    </h2>
                </div>

                {/* About Content */}
                <div className="max-w-4xl mx-auto flex flex-col gap-6">
                    <h3 className="text-heading text-2xl">
                        More than just learning to code.
                    </h3>

                    <p className="text-foreground text-body leading-relaxed">
                        I'm a Computer Science Engineering student at
                        Panimalar Engineering College, Chennai, with a
                        strong interest in software development and
                        building practical applications.
                    </p>

                    <p className="text-foreground text-body leading-relaxed">
                        My development journey started with frontend
                        technologies, where I built projects that helped
                        me understand how web applications work. I enjoy
                        turning ideas into functional products and solving
                        problems through code.
                    </p>

                    <p className="text-foreground text-body leading-relaxed">
                        Currently, I'm focusing on Java backend development,
                        strengthening my knowledge of databases and
                        exploring full-stack development.
                    </p>
                </div>

            </div>
        </section>
    );
}

export default About;