import Navigation from "@/sections/Navigation";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Services from "@/sections/Services";
import Testimonials from "@/sections/Testimonials";
import Footer from "@/sections/Footer";
import MultiStepForm from "@/sections/MultiForm";

export default function Home() {
  return (
    <>
     <Navigation/>
     <Hero/>
     <About/>
     <Services/>
     <Testimonials/>
     <Contact/>
     <MultiStepForm/>
     <Footer/>

    </>
  );
}
