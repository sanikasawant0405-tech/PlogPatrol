import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


import ploggingImg from "../assets/plogging.jpg";
import donationImg from "../assets/donation.jpg";

function Dashboard() {

  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <>
      <Navbar />

      <div className="dashboard-wrapper">

        {/* ✅ User Greeting */}
        <h1 className="dashboard-title">
          Welcome, {user?.fullName || "Eco Warrior"} 🌿
        </h1>
        <p className="dashboard-subtitle">
          Choose how you want to contribute today
        </p>

        <div className="card-container">

          {/* 🌱 Go Plogging Card */}
          <div 
            className="dashboard-card"
            onClick={() => navigate("/plog-main")}
          >
            <img src={ploggingImg} alt="Plogging" />
            <div className="card-content">
              <h2>Go Plogging</h2>
              <p>
                Combine fitness with environmental action and clean your surroundings.
              </p>
              <button>Start Now</button>
            </div>
          </div>

          {/* 💚 Donation Card */}
          <div 
            className="dashboard-card"
            onClick={() => navigate("/donor-main")}
          >
            <img src={donationImg} alt="Donation" />
            <div className="card-content">
              <h2>Make a Donation</h2>
              <p>
                Support green initiatives and help build a cleaner future.
              </p>
              <button>Donate Now</button>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Dashboard;