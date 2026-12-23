import { useState, useEffect } from "react";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import AboutSection from "../components/AboutSection";
import Slider from "../components/Slider";
import Footer from "../components/Footer";

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2500);
  }, []);

  return (
    <>
      {loading && <Loader />}
      {!loading && (
        <>
          <Navbar />
          <AboutSection />
          <Slider />
          <Footer />
        </>
      )}
    </>
  );
}

export default Home;
