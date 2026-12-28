import {Sun,Moon}from "lucide-react";
function NavBar({ darkMode, setDarkMode }) {
    return(
        <>
        <nav className="p-3 border-b fixed top-0 w-full bg-accent z-50">

            <ul className="flex justify-around items-center w-full">
                {["home","about","skills","projects","contact"].map((item)=>(
                    <li key={item}><a href={`#${item}`} className="transition duration-300 hover:scale-110 hover:text-heading capitalize">{item}</a></li>
                ))}
                <li><button onClick={()=>setDarkMode(!darkMode)} aria-label="Toggle dark mode" className="p-2 rounded-full hover:bg-background transition">{darkMode ? <Sun size={20} />:<Moon size={20} />}</button></li>
            </ul>
            
        </nav>
        </>
    );
}

export default NavBar