function NavBar(){
    return(
        <>
        <div className="p-3 border-b fixed top-0 w-full">
            <ul className="flex justify-around w-full">
                <a href="#" className="transition duration-500 hover:scale-110 hover:text-heading">Home</a>
                <a href="#" className="transition duration-500 hover:scale-110 hover:text-heading">About</a>
                <a href="#" className="transition duration-500 hover:scale-110 hover:text-heading">Skills</a>
                <a href="#" className="transition duration-500 hover:scale-110 hover:text-heading">Projects</a>
                <a href="#" className="transition duration-500 hover:scale-110 hover:text-heading">Contect</a>
            </ul>
        </div>
        </>
    );
}

export default NavBar