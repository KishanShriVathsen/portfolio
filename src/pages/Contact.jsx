
function Contact() {

    const contactDetails = [
        {
            title: "Email",
            value: "kishanshrivathsen272008@gmail.com",
            link: "mailto:kishanshrivathsen272008@gmail.com"
        },
        {
            title: "LinkedIn",
            value: "LinkedIn Profile",
            link: "https://www.linkedin.com/in/kishan-shri-vathsen-m-a20808391/"
        },
        {
            title: "GitHub",
            value: "GitHub Profile",
            link: "https://github.com/KishanShriVathsen"
        }
    ];

    return (
        <section id="contact" className="section container-custom">

            {/* Section Heading */}
            <div className="border-b border-accent pb-6 mb-10">
                <p className="text-foreground text-sm font-medium mb-3">
                    GET IN TOUCH
                </p>

                <h2 className="section-title">
                    Contact Me
                </h2>

                <p className="text-foreground mt-3 max-w-2xl">
                    Have a question, opportunity, or just want to connect?
                    Feel free to reach out.
                </p>
            </div>

            {/* Contact Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Contact Information */}
                <div className="flex flex-col gap-6">

                    <h3>Let's Connect</h3>

                    <p className="text-foreground leading-relaxed">
                        I'm open to connecting with developers,
                        discussing ideas, and exploring internship
                        and career opportunities.
                    </p>

                    <div className="flex flex-col gap-5">

                        {contactDetails.map((item) => (
                            <div key={item.title} className="card">
                                <h4 className="text-heading mb-2">
                                    {item.title}
                                </h4>

                                <a
                                    href={item.link}
                                    target={item.title === "Email" ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                    className="text-foreground underline underline-offset-4"
                                >
                                    {item.value}
                                </a>
                            </div>
                        ))}

                    </div>

                </div>

                {/* Contact Form */}
                <form
                    action="mailto:your-email@gmail.com"
                    method="post"
                    encType="text/plain"
                    className="card flex flex-col gap-5"
                >

                    <h3>Send a Message</h3>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="name">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="Name"
                            placeholder="Enter your name"
                            required
                            className="w-full rounded-lg border border-accent bg-background p-3 text-heading outline-none focus:ring-2 focus:ring-accent"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email">Your Email</label>
                        <input
                            type="email"
                            id="email"
                            name="Email"
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-lg border border-accent bg-background p-3 text-heading outline-none focus:ring-2 focus:ring-accent"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="Message"
                            rows="5"
                            placeholder="Write your message..."
                            required
                            className="w-full rounded-lg border border-accent bg-background p-3 text-heading outline-none focus:ring-2 focus:ring-accent resize-none"
                        />
                    </div>

                    <button type="submit" className="btn-primary">
                        Send Message
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Contact;
