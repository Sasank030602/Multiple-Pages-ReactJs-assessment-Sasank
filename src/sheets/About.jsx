import Navbar from "../components/borders/Navbar";
import Header from "../components/borders/Header";
import AboutBanner from "../components/About/AboutBanner";
import AboutSection from "../components/About/About";
import FooterSection from "../components/borders/FooterSection";
import BusinessSection from "../components/Home/BusinessSection";
import TestimonialsSection from "../components/Home/TestimonialsSection";
import TeamMembers from "../components/About/TeamMembers";
import NewsletterBanner from "../components/About/NewsletterBanner";

function About() {
  return (
    <>
      <Navbar />
      <Header />
      <AboutBanner />
      <AboutSection />
      <BusinessSection />
      <TestimonialsSection />
      <TeamMembers />
      <NewsletterBanner />
      <FooterSection />
    </>
  );
}

export default About;