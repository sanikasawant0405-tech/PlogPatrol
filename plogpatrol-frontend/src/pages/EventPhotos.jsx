import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function EventPhotos() {

  const { eventId } = useParams();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    axios.get(`/gallery/events/${eventId}`)
      .then(res => setPhotos(res.data))
      .catch(err => console.error(err));
  }, [eventId]);

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Event Photos</h1>

        <div className="photo-grid">
          {photos.map(photo => (
            <img 
              key={photo.id}
              src={photo.imageUrl}
              alt="event"
              className="gallery-image"
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default EventPhotos;