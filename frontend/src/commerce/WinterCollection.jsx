
import React from "react";
import { useNavigate } from "react-router-dom";
import "./WinterCollection.css";

const WinterCollection = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // Winter products directly inside this component
  const winterProducts = [
    {
      id: 101,
      name: "Classic Winter Coat",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85",
    },
    {
      id: 102,
      name: "Elegant Winter Outfit",
      price: 1899,
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85",
    },
    {
      id: 103,
      name: "Stylish Sweater Look",
      price: 1499,
      image:
        "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=85",
    },
    {
      id: 104,
      name: "Winter Fashion Dress",
      price: 2199,
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85",
    },
    {
      id: 105,
      name: "Cozy Winter Style",
      price: 1699,
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85",
    },
    {
      id: 106,
      name: "Premium Winter Look",
      price: 2799,
      image:
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=85",
    },
  ];

  // Add product to cart
  const handleAddToCart = (product) => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/Sign");
      return;
    }

    const alreadyAdded = cartItems.some(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {
      alert("Product is already added to your cart!");
      return;
    }

    setCartItems((prevItems) => [
      ...prevItems,
      { ...product, quantity: 1 },
    ]);

    alert("Product added to cart successfully!");
  };

  // Buy selected product
  const handleBuyNow = (product) => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/Sign");
      return;
    }

    navigate("/Form", {
      state: {
        buyNowItems: [
          {
            ...product,
            quantity: 1,
          },
        ],
      },
    });
  };

  return (
    <section className="winter-page">

      <div className="winter-page-heading">
        <p>ATELIER • WINTER 2026</p>
        <h1>Winter Collection</h1>
        <span>
          Your winter wardrobe deserves something beautiful.
        </span>
      </div>

      <div className="winter-product-grid">
        {winterProducts.map((product) => (
          <div className="winter-card" key={product.id}>

            <div className="winter-card-image">
              <img
                src={product.image}
                alt={product.name}
              />
            </div>

            <div className="winter-card-details">
              <h3>{product.name}</h3>

              <p className="winter-product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <div className="winter-card-buttons">
                <button
                  className="winter-add-button"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>

                <button
                  className="winter-buy-button"
                  onClick={() => handleBuyNow(product)}
                >
                  Buy Now
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default WinterCollection;
