import { useContext, useEffect, useState } from "react";
import axios from "../api/axios";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function EditProfile() {

  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setEmail(user.email);
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const res = await axios.put(`/users/${user.id}`, {
        fullName,
        email
      });

      // Update AuthContext with new data
      login(res.data);

      setMessage("Profile updated successfully!");

      setTimeout(() => {
        navigate("/profile");
      }, 1200);

    } catch (err) {
      console.error(err);
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="registration-container">
        <div className="registration-form">
          <h1>Edit Profile</h1>

          {message && <p className="success-message">{message}</p>}

          <form onSubmit={handleUpdate}>

            <label>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Profile"}
            </button>

          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default EditProfile;