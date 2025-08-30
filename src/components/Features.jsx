import React from "react";

const Features = () => {
  return (
    <section id="features" className="features">
      <h3>Features</h3>
      <div className="features-grid">
        <div className="feature-card">
          <div className="icon">🔔</div>
          <h4>Smart Reminders</h4>
          <p>Never forget again with persistent reminders that stay until you finish the task.</p>
        </div>
        <div className="feature-card">
          <div className="icon">📤</div>
          <h4>Photo Proof</h4>
          <p>Upload a photo to confirm completion—no excuses, just proof.</p>
        </div>
        <div className="feature-card">
          <div className="icon">✅</div>
          <h4>Track Progress</h4>
          <p>View your history and build streaks as you stick to your commitments.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
