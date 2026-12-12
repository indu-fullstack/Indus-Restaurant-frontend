
import "./Items.css";
import React, { useState, useEffect } from "react";
import API from "../services/api";
import Toast from "./Toast";
import { useParams } from "react-router-dom";
const categories = [
  {
    id: "tiffins",
    title: "Tiffins",
    subtitle: "A delicious start to your day"
  },
  {
    id: "meals",
    title: "Meals",
    subtitle: "Wholesome food for a satisfying meal"
  },
  {
    id: "snacks",
    title: "Snacks",
    subtitle: "Little bites, big happiness"
  },
  {
    id: "dinner",
    title: "Dinner",
    subtitle: "End your day with something delicious"
  }
];

function Items() {
  const { category } = useParams();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [addingItem, setAddingItem] = useState(null);

  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  useEffect(() => {

    const fetchFoodItems = async () => {

      try {
        const response = await API.get("/food-items");
        setFoodItems(response.data);
        console.log("Food Items:", response.data);

      } catch (error) {
        console.error("Error fetching food items:", error);

        setToast({
          message: "Unable to load food items. Please try again.",
          type: "error"
        });
      }

    };

    fetchFoodItems();

  }, []);
  useEffect(() => {

  const validCategory = categories.some(
    (section) => section.id === category
  );

  setSelectedCategory(validCategory ? category : null);

}, [category]);

  // ADD FOOD ITEM TO BACKEND CART

  const handleAddToCart = async (food) => {

    try {

      setAddingItem(food.id);

      const response = await API.post("/cart/add", null, {
        params: {
          foodItemId: food.id,
          quantity: 1
        }
      });

      console.log("CART SUCCESS:", response.data);

      setToast({
        message: `${food.name} added to your cart successfully!`,
        type: "success"
      });

    } catch (error) {

      console.log("CART ERROR STATUS:", error.response?.status);
      console.log("CART ERROR DATA:", error.response?.data);
      console.log("CART ERROR MESSAGE:", error.message);

      const status = error.response?.status;

      if (status === 401 || status === 403) {

        setToast({
          message: "Please login to add food items to your cart.",
          type: "error"
        });

      } else {

        const errorMessage =
          error.response?.data?.message ||
          error.response?.data ||
          "Something went wrong. Please try again.";

        setToast({
          message:
            typeof errorMessage === "string"
              ? errorMessage
              : "Unable to add item to cart. Please try again.",
          type: "error"
        });

      }

    } finally {

      setAddingItem(null);

    }

  };

  const foodSections = categories.map((section) => ({

    ...section,

    items: foodItems.filter(
      (food) =>
        food.category?.toLowerCase() === section.title.toLowerCase()
    )

  }));

  return (

    <div className="items-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <section className="items-hero">

        <div className="items-hero-content">

          <span className="items-tag">EXPLORE OUR MENU</span>

          <h1>Good Food. Great Choices.</h1>

          <p>
            From delicious morning tiffins to satisfying meals and evening
            snacks, discover something special for every craving.
          </p>

          <a href="#food-categories" className="items-hero-btn">
            Explore Menu
          </a>

        </div>

      </section>

      <section className="category-navigation" id="food-categories">

        <div className="category-heading">

          <span className="items-tag">OUR MENU</span>

          <h2>Explore Our Categories</h2>

          <p>Fresh flavours and delicious choices, all in one place.</p>

        </div>

        <div className="category-links">

          {foodSections.map((section) => (

            <button
              key={section.id}
              onClick={() => setSelectedCategory(section.id)}
              className={selectedCategory === section.id ? "active" : ""}
            >
              {section.title}
            </button>

          ))}

        </div>

      </section>

      <main className="food-menu-container">

        {selectedCategory === null ? (

          foodSections.map((section) => (

            <section className="food-section" key={section.id}>

              <div className="food-section-heading">

                <div>
                  <h2>{section.title}</h2>
                  <p>{section.subtitle}</p>
                </div>

                <button
                  className="view-all-link"
                  onClick={() => setSelectedCategory(section.id)}
                >
                  View All →
                </button>

              </div>

              <div className="food-grid">

                {section.items.slice(0, 4).map((food) => (

                  <article className="food-card" key={food.id}>

                    <div className="food-image-wrapper">
                      <img src={food.image} alt={food.name} />
                    </div>

                    <div className="food-card-content">

                      <h3>{food.name}</h3>
                      <p>{food.description}</p>

                      <div className="food-card-bottom">

                        <span className="food-price">
                          ₹{food.price}
                        </span>

                        <button
                          className="add-cart-btn"
                          onClick={() => handleAddToCart(food)}
                          disabled={addingItem === food.id}
                        >
                          {addingItem === food.id ? "Adding..." : "+ Add"}
                        </button>

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            </section>

          ))

        ) : (

          foodSections
            .filter((section) => section.id === selectedCategory)
            .map((section) => (

              <section className="food-section" key={section.id}>

                <div className="food-section-heading">

                  <div>
                    <h2>{section.title}</h2>
                    <p>{section.subtitle}</p>
                  </div>

                  <button
                    className="view-all-link"
                    onClick={() => setSelectedCategory(null)}
                  >
                    ← All Categories
                  </button>

                </div>

                <div className="food-grid">

                  {section.items.map((food) => (

                    <article className="food-card" key={food.id}>

                      <div className="food-image-wrapper">
                        <img src={food.image} alt={food.name} />
                      </div>

                      <div className="food-card-content">

                        <h3>{food.name}</h3>
                        <p>{food.description}</p>

                        <div className="food-card-bottom">

                          <span className="food-price">
                            ₹{food.price}
                          </span>

                          <button
                            className="add-cart-btn"
                            onClick={() => handleAddToCart(food)}
                            disabled={addingItem === food.id}
                          >
                            {addingItem === food.id ? "Adding..." : "+ Add"}
                          </button>

                        </div>

                      </div>

                    </article>

                  ))}

                </div>

              </section>

            ))

        )}

      </main>

      <section className="items-bottom-cta">

        <span>YOUR HAPPINESS, OUR RECIPE</span>

        <h2>Good Food Is Always a Good Idea.</h2>

        <p>
          Find your favourite flavour and make your next meal special.
        </p>

        <a href="#food-categories">Explore More</a>

      </section>

    </div>

  );

}

export default Items;
