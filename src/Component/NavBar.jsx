
import { Link } from "react-router-dom";
function NavBar(){
    return(
        <>
        <div className="p-3 border-b fixed top-0 w-full bg-accent">
            <ul className="flex justify-around w-full">
                <Link to="/" className="transition duration-500 hover:scale-115 hover:text-heading">Home</Link>
                <Link to="/About" className="transition duration-500 hover:scale-115 hover:text-heading">About</Link>
                <Link to="/Skills" className="transition duration-500 hover:scale-115 hover:text-heading">Skills</Link>
                <Link to="/Project" className="transition duration-500 hover:scale-115 hover:text-heading">Projects</Link>
                <Link to="/Contact" className="transition duration-500 hover:scale-115 hover:text-heading">Contect</Link>
            </ul>
        </div>
        </>
    );
}

export default NavBar