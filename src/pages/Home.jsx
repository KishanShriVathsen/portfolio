function Home(){
    return(
        <div className="mt-32 flex flex-col gap-8 p-5">
            <div>
                 <h1 className="text-foreground">I'M Kishan Shri Vathsen M</h1>
            </div>
            <div className="flex flex-col gap-4">
                <h2>Aspiring Java Full Stack Developer</h2>
                <p>I Building practical web applications with a focus on backend development and problem-solving.</p>
            </div>
            <div className="flex gap-10">
                <buttom className="btn-primary"><h4 className="text-background">View Project</h4></buttom>
                <buttom className="btn-outline">Contact Me</buttom>
            </div>
        </div>
    );
}

export default Home