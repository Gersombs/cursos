import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./page/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import CourseDetail from "./components/CourseDetail"
import { useEffect, useState } from "react"
import AllCourses from "./components/AllCourses"
 
const useScroll = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrolled;
};

function App() {


  const scrolled = useScroll();

  return (
    <>
    <Router>
    <Navbar scrolled={scrolled} />
    <Routes>
    <Route path="/" element={ <Home/>}/>
    <Route path="/courses" element={ <AllCourses/>}/>
    <Route path="/course/:id" element={<CourseDetail/>}/>
    </Routes>
    <Footer/>
    </Router>
    </>
  )
}

export default App