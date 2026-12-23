import { useContext, useEffect, useState } from "react";
import axios from "../api/axios";
import { AuthContext } from "../auth/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function ViewProfile() {

  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {

    if (!user?.id) return;

    axios.get(`/users/${user.id}`)
      .then(res => {
        setProfile(res.data);
      })
      .catch(err => {
        console.error("Profile fetch error:", err);
      });

  }, [user]);

  return (
    <>
      <Navbar />

      <div className="profile-container">
        {profile ? (
          <div className="profile-box">
            <h2>My Profile</h2>

            <p><strong>Full Name:</strong> {profile.fullName}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Role:</strong> {profile.role}</p>
            <Link to="/edit-profile">
  <button className="login-btn" style={{ marginTop: "15px" }}>
    Edit Profile
  </button>
</Link>

          </div>
        ) : (
          <p>Loading profile...</p>
        )}
      </div>

      <Footer />
    </>
  );
}

export default ViewProfile;