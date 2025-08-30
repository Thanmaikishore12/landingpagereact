import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h2>
          Reminders That Don’t <span className="highlight">Let You Cheat</span>
        </h2>
        <p>
          Stay on top of your goals by proving you did them. Upload a quick
          photo to complete your reminders—no more skipping your meds,
          workouts, or tasks.
        </p>
        <div className="hero-buttons">
          <button className="btn primary">Start Free</button>
          <button className="btn secondary">Learn More</button>
        </div>
      </div>
      <div className="hero-img">
        <img
          src="https://illustrations.popsy.co/gray/reminders.svg"
          alt="Reminder Illustration"
        />
      </div>
    </section>
  );
};

export default Hero;
