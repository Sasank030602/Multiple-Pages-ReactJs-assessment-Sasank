import Navbar from "../components/borders/Navbar";
import Header from "../components/borders/Header";
import TeamBanner from "../components/Team/TeamBanner";
import TeamSection from "../components/Team/TeamSection";
import FooterSection from "../components/borders/FooterSection";

function Team() {
  return (
    <>
      <Navbar />
      <Header />
      <TeamBanner />
      <TeamSection />
      <FooterSection />
    </>
  );
}

export default Team;