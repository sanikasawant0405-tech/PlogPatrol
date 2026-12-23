import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";   // ✅ Your existing navbar
import Footer from "../components/Footer";   // ✅ Your existing footer
import "../styles/home.css"; // ✅ Your given CSS moved here

function DonorMain() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && (
        <div className="loader">
          <div className="heart"></div>
          <h1>Thank You for Your Generosity!</h1>
        </div>
      )}

      {/* ✅ Shared Navbar */}
      <Navbar />

      <div className="donation-container">

  <div className="donation-card">
    <h2>Goods Donation</h2>
    <p>
      Your generosity can be the spark that ignites change! 
      Donate goods today and help us plog our way to a healthier planet.
    </p>
    <button onClick={() => navigate("/donate-goods")}>
      Donate Goods
    </button>
  </div>

  <div className="donation-card">
    <h2>Cash Donation</h2>
    <p>
      Together, we can make a difference! Turn your generosity into action — 
      clean parks, pristine beaches, and litter-free neighborhoods.
    </p>
    <button onClick={() => navigate("/donate-cash")}>
      Donate Cash
    </button>
  </div>

</div>

      {/* ✅ Shared Footer */}
      <Footer />
    </>
  );
}

export default DonorMain;