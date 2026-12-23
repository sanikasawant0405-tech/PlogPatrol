import { Link } from "react-router-dom";

function AboutSection() {
  return (
    <div className="container">
      <h1>About Us</h1>

      <div className="info-boxes">
        {/* Same boxes copied exactly */}
        <div className="info-box">
          <div className="icon">📖</div>
          <h2>Our Story</h2>
          <p>
            Plogging began as a simple idea: combining jogging with
            environmental care.
          </p>
        </div>

        <div className="info-box">
          <div className="icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            We blend fitness with environmental stewardship through plogging.
          </p>
        </div>

        <div className="info-box">
          <div className="icon">🏃</div>
          <h2>What is Plogging?</h2>
          <p>Plogging is jogging while picking up litter.</p>
        </div>

        <div className="info-box">
          <div className="icon">🌍</div>
          <h2>Our Vision</h2>
          <p>
            A world where every step forward protects the environment.
          </p>
        </div>

        <div className="info-box">
          <div className="icon">💚</div>
          <h2>Our Values</h2>
          <p>
            Environmental responsibility, health, and community engagement.
          </p>
        </div>

        <div className="info-box">
          <div className="icon">🏆</div>
          <h2>Impact & Achievements</h2>
          <p>Over 100 events and thousands engaged.</p>
        </div>

        <div className="info-box">
          <div className="icon">🤝</div>
          <h2>How You Can Get Involved</h2>
          <p>Join events, volunteer, or donate.</p>
        </div>

        <div className="info-box">
          <div className="icon">👥</div>
          <h2>Meet the Team</h2>
          <p>Passionate individuals driving the mission.</p>
        </div>
      </div>

      <div className="call-to-action">
        <Link to="/register">Join Our Community</Link>
      </div>
    </div>
  );
}

export default AboutSection;
