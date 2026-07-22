import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/HeroSection";
import Services from "./components/Services/ServicesSection";
import FeaturedDoctors from "./components/Doctors/FeaturedDoctors";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Statistics from "./components/Statistics/Statistics";
import AppointmentCTA from "./components/AppointmentCTA/AppointmentCTA";
import Testimonials from "./components/Testimonials/Testimonials";
import Gallery from "./components/Gallery/ClinicGallery";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <FeaturedDoctors />
      <WhyChooseUs />
      <Statistics />
      <AppointmentCTA />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;