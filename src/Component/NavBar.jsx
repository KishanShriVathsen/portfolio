import {Sun,Moon}from "lucide-react";
function NavBar({ darkMode, setDarkMode }) {
    return(
        <>
        <div className="p-3 border-b fixed top-0 w-full bg-accent z-10">
            <ul className="flex justify-around w-full">
                <a href="#home" className="transition duration-500 hover:scale-115 hover:text-heading">Home</a>
                <a href="#about" className="transition duration-500 hover:scale-115 hover:text-heading">About</a>
                <a href="#skills" className="transition duration-500 hover:scale-115 hover:text-heading">Skills</a>
                <a href="#projects" className="transition duration-500 hover:scale-115 hover:text-heading">Projects</a>
                <a href="#contact" className="transition duration-500 hover:scale-115 hover:text-heading">Contact</a>
                <li>
                    <button onClick={()=>setDarkMode(!darkMode)} aria-label="Toggle dark mode" className="p-2 rounded-full hover:bg-background transition">{darkMode ? <Sun size={20} />:<Moon size={20} />}</button>
                </li>
            </ul>
        </div>
        </>
    );
}

export default NavBar