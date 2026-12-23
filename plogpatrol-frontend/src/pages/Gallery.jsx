import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Gallery() {

  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/gallery/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Photo Gallery</h1>

        <div className="info-boxes">
          {events.map(event => (
            <div 
              key={event.id}
              className="info-box"
              onClick={() => navigate(`/gallery/${event.id}`)}
              style={{ cursor: "pointer" }}
            >
              <h2>{event.eventName}</h2>
              <p>{event.eventDate}</p>
              <p>{event.location}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Gallery;