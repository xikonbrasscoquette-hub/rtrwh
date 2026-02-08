import "../styles/landing.css";

export default function LandingPage({ onEnter }) {
  return (
    <div className="landing-root">
      {/* ambient layers */}
      <div className="aerial-layer moss" />
      <div className="aerial-layer water" />
      <div className="aerial-layer haze" />

      {/* UI */}
      <div className="wrapper">
        <div className="card">
          <p className="eyebrow">
            A Project by RAIT DY Patil
          </p>

          <h1>
            Rooftop Rainwater <br />
            Harvesting
          </h1>

          <p className="description">
            creating smart, decentralized systems to collect, filter, and store rainwater from building roofs to combat water scarcity
          </p>

          <div className="divider" />

          <button onClick={onEnter}>
            ENTER DASHBOARD →
          </button>
        </div>
      </div>
    </div>
  );
}
