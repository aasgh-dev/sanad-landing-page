import "../css/Feature.css";

export default function FeatureCard({title,subtitle,icon}) {
  return (
    <div className="feature-card">
      <div className="card-icon">
        <img src={icon} alt="icon-time"></img>
      </div>

      <div className="card-title">
        <span>{title}</span>
      </div>

      <div className="card-subtitle">
        <span>{subtitle}</span>
      </div>
    </div>
  );
}
