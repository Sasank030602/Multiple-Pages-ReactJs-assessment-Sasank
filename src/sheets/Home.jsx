import Navbar from "../components/borders/Navbar";
import Header from "../components/borders/Header";
import ITSection from "../components/Home/ITSection";
import About from "../components/Home/About";
import ServicesSection from "../components/Home/ServicesSection";
import SubscribeSection from "../components/Home/SubscribeSection";
import ProjectSection from "../components/Home/ProjectSection";
import BusinessSection from "../components/Home/BusinessSection";
import PricingSection from "../components/Home/PricingSection";
import CustomerSection from "../components/Home/CustomerSection";
import TestimonialsSection from "../components/Home/TestimonialsSection";
import BlogSection from "../components/Home/BlogSection";
import FooterSection from "../components/borders/FooterSection";

function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <ITSection />
      <About />
      <ServicesSection />
      <SubscribeSection />
      <ProjectSection />
      <BusinessSection />
      <PricingSection />
      <CustomerSection />
      <TestimonialsSection />
      <BlogSection />
      <FooterSection />
    </>
  );
}

export default Home;
