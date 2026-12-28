function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-accent">
            <div className="container-custom flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">

                {/* Copyright */}
                <p className="text-sm text-center sm:text-left"> © {currentYear} Kishan Shri Vathsen. All rights reserved. </p>

                {/* Social Links */}
                <div className="flex items-center gap-6 text-sm">
                    <a href="https://github.com/KishanShriVathsen" target="_blank" rel="noopener noreferrer" className="transition hover:text-heading" >
                        GitHub
                    </a>

                    <a href="https://www.linkedin.com/in/kishan-shri-vathsen-m-a20808391/" target="_blank" rel="noopener noreferrer" className="transition hover:text-heading" >
                        LinkedIn
                    </a>

                    <a href="mailto:kishanshrivathsen272008@gmail.com" className="transition hover:text-heading" >
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;