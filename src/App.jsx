import Combine from "./combinepage/Combine"
import Footer from "./components/layout/Footer"
import Navbar from "./components/layout/Navbar"
import { useEffect } from "react"
import AOS from 'aos'
import "aos/dist/aos.css"

const App = () => {


  // Show The Top Screen
  useEffect(() => {
    window.scrollTo(0, 0);
  }, );

  // AOS
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 1000,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  },);


  return (
    <>

     <Navbar/>
     <Combine/>
     <Footer/>
      
    </>
  )
}

export default App
