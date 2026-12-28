import NavBar from "./Component/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import { useState,useEffect } from "react";
function App(){
  const [darkMode,setDarkMode]=useState(()=>{
    return localStorage.getItem("theme")==="dark";
  });
  useEffect(()=>{
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    },[darkMode]
  );
  return(
    <>
    <NavBar darkMode={darkMode} setDarkMode={setDarkMode}/>
    <Home/>
    <About/>
    <Skills/>
    <Projects/>
    <Contact/>
    <Footer/>
    </>
  );
}

export default App