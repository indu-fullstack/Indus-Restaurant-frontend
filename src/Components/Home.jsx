
import React from "react";

import "./Home.css";


function Home() {

  const categories = [
    {
      name: "Snacks",
      image: "https://i.pinimg.com/1200x/a3/16/ed/a316ed85703828b008a1aa8e140bd9be.jpg"
    },
    {
      name: "Tiffins",
      image: "https://i.pinimg.com/736x/19/dc/0c/19dc0ce76bf9d02edac55196445af428.jpg"
    },
    {
      name: "Meals",
      image: "https://i.pinimg.com/736x/31/68/c8/3168c83396ad42d422a592924d89d737.jpg"
    },
    {
      name: "Dinner",
      image: "https://i.pinimg.com/736x/bf/c1/41/bfc141e8ecf0bd50891aa5d356fbdb50.jpg"
    }
  ];

  return (
    <div>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-content">
          <p className="hero-label">
            WELCOME TO INDUS RESTAURANT
          </p>

          <h1>
            Discover the Taste
            <br />
            of <span>Happiness.</span>
          </h1>

          <p className="hero-description">
            Delicious food, fresh ingredients and unforgettable
            flavours. Experience the joy of great food with us.
          </p>

          <a href="/items" className="explore-btn">
            Explore Menu →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://i.pinimg.com/736x/5b/2d/90/5b2d90c8538fb59f07a41794427e861b.jpg"
            alt="Delicious restaurant food"
          />
        </div>

      </section>


      {/* POPULAR CATEGORIES */}

      <section className="categories-section" id="items">

        <div className="section-heading">
          <p>EXPLORE OUR MENU</p>
          <h2>Popular Categories</h2>
          <span>
            Choose your favourite food category
          </span>
        </div>

        <div className="categories-container">

          {categories.map((category, index) => (
            <div className="category-card" key={index}>

              <img
                src={category.image}
                alt={category.name}
              />

              <div className="category-info">
                <h3>{category.name}</h3>
                <a href={`/items/${category.name.toLowerCase()}`}>
                  Explore →
                </a>
              </div>

            </div>
          ))}

        </div>

      </section>

{/* RESTAURANT HIGHLIGHTS */}

<section className="highlights-section">

  <div className="highlight-item">
    <span className="highlight-icon">✦</span>
    <div>
      <h3>Freshly Prepared</h3>
      <p>Fresh ingredients in every meal</p>
    </div>
  </div>

  <div className="highlight-item">
    <span className="highlight-icon">₹</span>
    <div>
      <h3>Affordable Prices</h3>
      <p>Great taste at fair prices</p>
    </div>
  </div>

  <div className="highlight-item">
    <span className="highlight-icon">♨</span>
    <div>
      <h3>Wide Variety</h3>
      <p>Something for every craving</p>
    </div>
  </div>

  <div className="highlight-item">
    <span className="highlight-icon">➜</span>
    <div>
      <h3>Easy Ordering</h3>
      <p>Order your favourites with ease</p>
    </div>
  </div>

</section>




      {/* POPULAR DISHES */}

      <section className="popular-section">

        <div className="section-heading">
          <p>OUR SPECIALITIES</p>
          <h2>Popular Dishes</h2>
          <span>Discover our delicious favourites</span>
        </div>

        <div className="dish-container">

          <div className="dish-card">
            <img
              src="https://i.pinimg.com/736x/95/bb/44/95bb441c7b7b24587740acd5dc9c05c6.jpg"
              alt="Uggani Bajji"
            />
            <h3>Special Ap Dish</h3>
            <p>Fresh and delicious flavours</p>
            <h4>₹80</h4>
          </div>

          <div className="dish-card">
            <img
              src="https://i.pinimg.com/736x/d3/74/6f/d3746f1dfef0eaa14577503ddddf1775.jpg"
              alt="Special Chicken curry"
            />
            <h3>Special Chicken curry</h3>
            <p>Rich and aromatic flavours</p>
            <h4>₹130</h4>
          </div>

          <div className="dish-card">
            <img
              src="https://i.pinimg.com/736x/2a/61/d7/2a61d789edcb3d6db440eb6871a03883.jpg"
              alt="Roti pachadi"
            />
            <h3>Roti pachadi</h3>
            <p>Perfect for every occasion</p>
            <h4>₹60</h4>
           
          </div>

          <div className="dish-card">
            <img
              src="https://i.pinimg.com/736x/a7/35/d2/a735d270e21ee4e8380446ac7982e437.jpg"
              alt="Omlette"
            />
            <h3>Tasty Omlette</h3>
            <p>Perfect for every occasion</p>
            <h4>₹40</h4>
            
          </div>

          <div className="dish-card">
            <img
              src="https://i.pinimg.com/1200x/3a/27/4d/3a274d1fe1759fc3d00d2aa5e3015ce8.jpg"
              alt="Dosa"
            />
            <h3>Special Dosa</h3>
            <p>Perfect for every occasion</p>
            <h4>₹80</h4>
            
          </div>

        </div>

      </section>
      {/* WHY CHOOSE INDUS */}

<section className="why-section">

  <div className="section-heading">
    <p>THE INDUS EXPERIENCE</p>
    <h2>Why Choose Indus?</h2>
    <span>More than just food, we serve happiness.</span>
  </div>

  <div className="why-container">

    <div className="why-card">
      <span>01</span>
      <h3>Quality You Can Trust</h3>
      <p>
        We focus on quality ingredients, delicious flavours
        and carefully prepared meals.
      </p>
    </div>

    <div className="why-card">
      <span>02</span>
      <h3>Made With Care</h3>
      <p>
        Every dish is prepared with attention to taste,
        freshness and hygiene.
      </p>
    </div>

    <div className="why-card">
      <span>03</span>
      <h3>Pocket-Friendly Dining</h3>
      <p>
        Enjoy your favourite food with great taste
        at reasonable prices.
      </p>
    </div>

    <div className="why-card">
      <span>04</span>
      <h3>Convenient Ordering</h3>
      <p>
        Explore our menu, select your dishes
        and order them with ease.
      </p>
    </div>

  </div>

</section>



      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <div>
          <p className="hero-label">ABOUT OUR RESTAURANT</p>
          <h2>Good Food Brings People Together.</h2>
          <p>
            At Indus Restaurant, we believe every meal should
            be a memorable experience. We bring delicious
            flavours and quality food to your table.
          </p>
        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">
        <h2>INDUS<span>.</span></h2>
        <p>Good Food. Great Moments.</p>
        <p>© 2026 Indus Restaurant. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
