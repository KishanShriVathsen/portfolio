function NavBar(){
    return(
        <>
        <div className="p-3 border-b">
            <ul className="flex justify-around">
                <a href="#" className="transition duration-500 hover:scale-105 hover:bg-accent p-1.5 rounded-lg">Home</a>
                <a href="#" className="transition duration-500 hover:scale-105 hover:bg-accent p-1.5 rounded-lg">About</a>
                <a href="#" className="transition duration-500 hover:scale-105 hover:bg-accent p-1.5 rounded-lg">Skills</a>
                <a href="#" className="transition duration-500 hover:scale-105 hover:bg-accent p-1.5 rounded-lg">Projects</a>
                <a href="#" className="transition duration-500 hover:scale-105 hover:bg-accent p-1.5 rounded-lg">Contect</a>
            </ul>
        </div>
        </>
    );
}

export default NavBar