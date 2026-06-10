import Navbar from "../components/borders/Navbar";
import Header from "../components/borders/Header";
import ContactBanner from "../components/Contact/ContactBanner";
import ContactMap from "../components/Contact/ContactMap";
import ContactForm from "../components/Contact/ContactForm";
import FooterSection from "../components/borders/FooterSection";

function Contact() {
  return (
    <>
      <Navbar />
      <Header />
      <ContactBanner />
      <ContactMap />
      <ContactForm />
      <FooterSection />
    </>
  );
}

export default Contact;