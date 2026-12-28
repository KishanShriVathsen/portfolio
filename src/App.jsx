import NavBar from "./Component/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import { Routes, Route } from "react-router-dom";
function App(){
  return(
    <>
    <NavBar/>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="About" element={<About/>}/>
      <Route path="Skills" element={<Skills/>}/>
      <Route path="Project" element={<Projects/>}/>
      <Route path="Contact" element={<Contact/>}/>
      </Routes>
    </>
  );
}

export default App