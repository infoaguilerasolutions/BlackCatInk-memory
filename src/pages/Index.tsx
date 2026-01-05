import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ManualGallery from "@/components/ManualGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <NavBar />
      <Hero />
      <ManualGallery />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
