
import React from 'react';
import { useNavigate } from "react-router-dom";

const Product55 = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleChange = (product) => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/Sign");
      return;
    }

    const alreadyAdded = cartItems.find(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {
      alert("Product already added to cart");
      return;
    }

    setCartItems((prev) => [
      ...prev,
      {
        ...product,
        quantity: 1,
      },
    ]);

    alert("Product added to cart");
  };

  // BUY NOW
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
    <>
      {/* RESPONSIVE CSS */}
      <style>{`
  /* PRODUCT ROWS */
  .grp88,
  .grp99 {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
    margin: 30px auto 0;
    padding: 0 5%;
    max-width: 1350px;
    justify-content: center;
    align-items: stretch;
    box-sizing: border-box;
  }

  /* PRODUCT CARDS */
  .grp88 .card,
  .grp99 .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: none;
  }

  /* PRODUCT IMAGES */
  .grp88 .card-img-top,
  .grp99 .card-img-top,
  .grp88 .product-img,
  .grp99 .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover;
  }

  /* CARD BODY */
  .grp88 .card-body,
  .grp99 .card-body {
    padding: 18px;
    height: auto !important;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRODUCT PRICE */
  .grp88 .card-title,
  .grp99 .card-title {
    color: #7b263a;
    font-size: 19px;
    font-weight: 600;
    margin: 0 0 17px;
  }

  /* RUPEE ICON */
  .grp88 .card-title img,
  .grp99 .card-title img {
    height: 18px !important;
    width: auto;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* BUTTONS */
  .grp88 .card-body button,
  .grp99 .card-body button {
    display: inline-block;
    width: calc(50% - 6px);
    padding: 11px 5px;
    border: 1px solid #7b263a !important;
    border-radius: 0;
    background: #fff !important;
    color: #7b263a !important;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    box-sizing: border-box;
    margin: 0 !important;
  }

  /* ADD TO CART */
  .grp88 .card-body button:first-of-type,
  .grp99 .card-body button:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .grp88 .card-body button:last-of-type,
  .grp99 .card-body button:last-of-type {
    background: #7b263a !important;
    color: #fff !important;
    margin-left: 8px !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .grp88,
    .grp99 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 4%;
    }

    .grp88 .card-img-top,
    .grp99 .card-img-top {
      height: 350px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .grp88,
    .grp99 {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 0 15px;
      margin-top: 22px;
    }

    .grp88 .card,
    .grp99 .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .grp88 .card-img-top,
    .grp99 .card-img-top {
      height: 350px !important;
    }

    .grp88 .card-body,
    .grp99 .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .grp88,
    .grp99 {
      padding: 0 10px;
      gap: 18px;
    }

    .grp88 .card-img-top,
    .grp99 .card-img-top {
      height: 300px !important;
    }

    .grp88 .card-body button,
    .grp99 .card-body button {
      font-size: 12px;
      padding: 10px 3px;
    }
  }
`}</style>
      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Cord-set Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        {/* FIRST ROW */}
        <div
          className="grp99"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px"
          }}
        >

          {/* PRODUCT 1 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1768033976371-0e4ef195dfa2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGt1cnRpfGVufDB8fDB8fHww"
              className="card-img-top"
              alt="Product 1"
              style={{ height: "400px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                3,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChange({
                  id: 68,
                  name: "Product 2",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1768033976371-0e4ef195dfa2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGt1cnRpfGVufDB8fDB8fHww"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 68,
                  name: "Product 2",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1768033976371-0e4ef195dfa2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGt1cnRpfGVufDB8fDB8fHww"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 2 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1764928947261-f5687e0faa4a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGt1cnRpfGVufDB8fDB8fHww"
              className="card-img-top"
              alt="Product 2"
              style={{ height: "400px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                5,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChange({
                  id: 35,
                  name: "Product 2",
                  price: 5000,
                  image: "https://images.unsplash.com/photo-1764928947261-f5687e0faa4a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGt1cnRpfGVufDB8fDB8fHww"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 35,
                  name: "Product 2",
                  price: 5000,
                  image: "https://images.unsplash.com/photo-1764928947261-f5687e0faa4a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGt1cnRpfGVufDB8fDB8fHww"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 3 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1765529374927-052599af9c82?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGt1cnRpfGVufDB8fDB8fHww"
              className="card-img-top"
              alt="Product 3"
              style={{ height: "400px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                4,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChange({
                  id: 36,
                  name: "Product 3",
                  price: 4000,
                  image: "https://images.unsplash.com/photo-1765529374927-052599af9c82?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGt1cnRpfGVufDB8fDB8fHww"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 36,
                  name: "Product 3",
                  price: 4000,
                  image: "https://images.unsplash.com/photo-1765529374927-052599af9c82?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGt1cnRpfGVufDB8fDB8fHww"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div
          className="grp88"
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >

          {/* PRODUCT 4 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1767687717463-1c9a555c76c1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM0fHx8ZW58MHx8fHx8"
              className="card-img-top"
              alt="Product 4"
              style={{ height: "400px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                3,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChange({
                  id: 69,
                  name: "Product 5",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1767785829375-4678f57a4f5c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDc3fHx8ZW58MHx8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 69,
                  name: "Product 5",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1767785829375-4678f57a4f5c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDc3fHx8ZW58MHx8fHx8"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 5 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1767785829375-4678f57a4f5c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDc3fHx8ZW58MHx8fHx8"
              className="card-img-top"
              alt="Product 5"
              style={{ height: "400px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                2,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChange({
                  id: 38,
                  name: "Product 5",
                  price: 2000,
                  image: "https://images.unsplash.com/photo-1767785829375-4678f57a4f5c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDc3fHx8ZW58MHx8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 38,
                  name: "Product 5",
                  price: 2000,
                  image: "https://images.unsplash.com/photo-1767785829375-4678f57a4f5c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDc3fHx8ZW58MHx8fHx8"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 6 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1763294631902-6e3b86b0b738?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM4fHx8ZW58MHx8fHx8"
              className="card-img-top"
              alt="Product 6"
              style={{ height: "400px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                4,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChange({
                  id: 39,
                  name: "Product 6",
                  price: 4000,
                  image: "https://images.unsplash.com/photo-1763294631902-6e3b86b0b738?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM4fHx8ZW58MHx8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 39,
                  name: "Product 6",
                  price: 4000,
                  image: "https://images.unsplash.com/photo-1763294631902-6e3b86b0b738?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM4fHx8ZW58MHx8fHx8"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Product55;
