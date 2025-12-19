import { useNavigate } from "react-router-dom";
import FeatureCard from "../components/FeatureCard";
import Navbar  from "../components/NavBar";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <Navbar />

      <section className="hero">
        <span className="badge">DAILY INSPIRATION</span>
        <h1>Gita Wisdom</h1>
        <p>
          Timeless guidance for modern life.
          Discover clarity in the words of the divine.
        </p>

        <div className="actions">
          <button onClick={() => navigate("/daily")} className="primary">
            Get Daily Shloka →
          </button>
          <button className="secondary">Explore Library</button>
        </div>
      </section>

      <section className="why">
        <h2>Why Read the Gita?</h2>
        <div className="features">
          <FeatureCard title="Daily Peace" description="Start your day with a calm mind and a perspective rooted in eternity, detached from temporary chaos.." />
          <FeatureCard title="Mental Clarity" description="Find clear, actionable answers to life's tough questions about duty, action, and purpose." />
          <FeatureCard title="Spiritual Growth" description="Deepen your connection with the divine and understand the self beyond the physical body." />
        </div>
      </section>
    </div>
  );
}
