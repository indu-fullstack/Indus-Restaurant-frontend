
import React from "react";
import "./About.css";


function About() {
  return (
    <div className="about-page">
      

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">WELCOME TO INDUS</span>

          <h1>
            Good Food. <br />
            <span>Beautiful Moments.</span>
          </h1>

          <p>
            Every great moment deserves great food.
            At Indus Restaurant, we bring together delicious
            flavours, satisfying meals and a convenient
            ordering experience to make every meal memorable.
          </p>
        
          <a href="/items" className="about-btn">
            Explore Our Menu
          </a>
        </div>

        <div className="about-hero-image">
          <img
            src="https://i.pinimg.com/736x/29/12/0e/29120eb80fcc52a056903c15f5e3f913.jpg"
            alt="Delicious freshly prepared food"
          />
        </div>
      </section>
    

      {/* Our Story */}
      <section className="our-story">
        <div className="story-image">
          <img
            src="https://i.pinimg.com/1200x/2a/17/ed/2a17ed52be871539722dc1c1a8282771.jpg"
            alt="Restaurant food"
          />
        </div>

        <div className="story-content">
          <span className="about-tag">OUR STORY</span>

          <h2>
            A Love for Food, <span>A Passion for Happiness.</span>
          </h2>

          <p>
            At Indus Restaurant, we believe food has the
            power to bring people together. What makes a
            meal special is not just its taste, but the
            happiness and memories shared around it.
          </p>

          <p>
            Our idea is simple — make delicious food
            accessible to everyone through a smooth and
            convenient online ordering experience.
            From quick snacks and morning tiffins to
            satisfying meals and delightful dinners,
            we have something for every craving.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-heading">
          <span className="about-tag">THE INDUS EXPERIENCE</span>

          <h2>
            Why People Choose <span>Indus.</span>
          </h2>

          <p>
            Great food, thoughtful service and convenience
            come together in every experience.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>Delicious Choices</h3>
            <p>
              Discover a variety of snacks, tiffins,
              meals and dinner options to satisfy
              every kind of craving.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">₹</div>
            <h3>Value for Money</h3>
            <p>
              Enjoy your favourite food with
              reasonable pricing and choices
              that suit your everyday needs.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">◷</div>
            <h3>Easy Ordering</h3>
            <p>
              Browse our menu, choose your
              favourite dishes and place your
              order with just a few clicks.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♡</div>
            <h3>Customer First</h3>
            <p>
              Your comfort and satisfaction
              matter to us. We aim to make
              every food order enjoyable.
            </p>
          </div>

        </div>
      </section>

      {/* Food Gallery */}
      <section className="about-gallery">
        <div className="section-heading">
          <span className="about-tag">A TASTE OF INDUS</span>

          <h2>
            Made for Every <span>Craving.</span>
          </h2>

          <p>
            From quick bites to fulfilling meals,
            discover the joy of good food.
          </p>
        </div>

        <div className="gallery-grid">
          <img
            src="https://i.pinimg.com/736x/9a/d8/84/9ad884618c3f8c12e68aab30cdfb5a6e.jpg"
            alt="Fresh healthy food"
          />

          <img
            src="https://i.pinimg.com/736x/a0/d3/e5/a0d3e5bd25b09f86ef3c7fcf89d017c1.jpg"
            alt="Delicious pizza"
          />

          <img
            src="https://i.pinimg.com/736x/29/1e/e1/291ee184ed30627f92276c93eaabc09e.jpg"
            alt="Fresh burger"
          />

          <img
            src="https://i.pinimg.com/1200x/ab/1c/84/ab1c84aeae572b4834f539ec6424db91.jpg"
            alt="Delicious meal"
          />
        </div>
      </section>

      {/* Our Promise */}
      <section className="about-cta">
        <span>YOUR CRAVINGS, OUR PASSION</span>

        <h2>
          Good Food Brings Us Together.
        </h2>

        <p>
          Make every meal special with Indus Restaurant.
          Your next favourite dish is just a click away.
        </p>

        <a href="/items" className="about-btn cta-btn">
          Order Now
        </a>
      </section>

    </div>
  );
}

export default About;
