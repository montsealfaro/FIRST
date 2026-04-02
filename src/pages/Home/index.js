import "./home.css";

import Header from "../../components/Header";
import Tarjetero from "../../components/CardsSection";
import Information from "../../components/InfoSection";
import AnotherSection from "../../components/AnotherSection";
import Footer from "../../components/Footer";
import { Collage } from "../../components/Section";

function Home() {
  return (
    <div className="home">
      <Header />
      <Tarjetero />
      <Collage />
      <Information />
      <AnotherSection />
      <Footer />
    </div>
  );
}

export default Home;

