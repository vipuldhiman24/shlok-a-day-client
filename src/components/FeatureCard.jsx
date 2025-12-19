import "./FeatureCard.css";




export default function FeatureCard({ title, description }) {
  return (
    <div className="feature-card">
      <h3>{title}</h3>
      <p className="description">{description}</p>
    </div>
  );
}
