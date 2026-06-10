import Navbar from "../components/borders/Navbar";
import Header from "../components/borders/Header";
import ServicesBanner from "../components/Services/ServicesBanner";
import ServicesGrow from "../components/Services/ServicesGrow";
import FooterSection from "../components/borders/FooterSection";
import ServicesNewsletter from "../components/Services/ServicesNewsletter";
import SubscribeSection from "../components/Home/SubscribeSection";
import PricingSection from "../components/Home/PricingSection";

function Services() {
  return (
    <>
      <Navbar />
      <Header />
      <ServicesBanner />
      <ServicesGrow />
      <SubscribeSection />
      <PricingSection/>
      <ServicesNewsletter />
      <FooterSection />
    </>
  );
}

export default Services;