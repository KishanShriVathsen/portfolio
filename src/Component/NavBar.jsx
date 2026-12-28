
import { Link } from "react-router-dom";
function NavBar(){
    return(
        <>
        <div className="p-3 border-b fixed top-0 w-full bg-accent">
            <ul className="flex justify-around w-full">
                <a href="#home" className="transition duration-500 hover:scale-115 hover:text-heading">Home</a>
                <a href="#about" className="transition duration-500 hover:scale-115 hover:text-heading">About</a>
                <a href="#skills" className="transition duration-500 hover:scale-115 hover:text-heading">Skills</a>
                <a href="#projects" className="transition duration-500 hover:scale-115 hover:text-heading">Projects</a>
                <a href="#contect" className="transition duration-500 hover:scale-115 hover:text-heading">Contect</a>
            </ul>
        </div>
        </>
    );
}

export default NavBar