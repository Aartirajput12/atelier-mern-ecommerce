
import React from 'react';
import { useNavigate } from "react-router-dom";

const Product7 = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleChg = (product) => {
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
  .grp66,
  .grp77 {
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
  .grp66 .card,
  .grp77 .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: none;
  }

  /* PRODUCT IMAGES */
  .grp66 .card-img-top,
  .grp77 .card-img-top,
  .grp66 .product-img,
  .grp77 .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover;
  }

  /* CARD BODY */
  .grp66 .card-body,
  .grp77 .card-body {
    padding: 18px;
    height: auto !important;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRODUCT PRICE */
  .grp66 .card-title,
  .grp77 .card-title {
    color: #7b263a;
    font-size: 19px;
    font-weight: 600;
    margin: 0 0 17px;
  }

  /* RUPEE ICON */
  .grp66 .card-title img,
  .grp77 .card-title img {
    height: 18px !important;
    width: auto;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* BUTTONS */
  .grp66 .card-body button,
  .grp77 .card-body button {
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
  .grp66 .card-body button:first-of-type,
  .grp77 .card-body button:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .grp66 .card-body button:last-of-type,
  .grp77 .card-body button:last-of-type {
    background: #7b263a !important;
    color: #fff !important;
    margin-left: 8px !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .grp66,
    .grp77 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 4%;
    }

    .grp66 .card-img-top,
    .grp77 .card-img-top {
      height: 350px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .grp66,
    .grp77 {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 0 15px;
      margin-top: 22px;
    }

    .grp66 .card,
    .grp77 .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .grp66 .card-img-top,
    .grp77 .card-img-top {
      height: 350px !important;
    }

    .grp66 .card-body,
    .grp77 .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .grp66,
    .grp77 {
      padding: 0 10px;
      gap: 18px;
    }

    .grp66 .card-img-top,
    .grp77 .card-img-top {
      height: 300px !important;
    }

    .grp66 .card-body button,
    .grp77 .card-body button {
      font-size: 12px;
      padding: 10px 3px;
    }
  }
`}</style>
      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Bottom wear Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        {/* FIRST ROW */}
        <div
          className="grp77"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px"
          }}
        >

          {/* PRODUCT 1 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://plus.unsplash.com/premium_photo-1783874829440-b99f435a1d77?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8"
              className="card-img-top"
              alt="Product 1"
              style={{ height: "400px", objectFit: "cover" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                2000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChg({
                  id: 46,
                  name: "Product 1",
                  price: 2000,
                  image: "https://plus.unsplash.com/premium_photo-1783874829440-b99f435a1d77?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 46,
                  name: "Product 1",
                  price: 2000,
                  image: "https://plus.unsplash.com/premium_photo-1783874829440-b99f435a1d77?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 2 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1779406165834-662d6fd9f8f7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D"
              className="card-img-top"
              alt="Product 2"
              style={{ height: "400px", objectFit: "cover" }}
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
                onClick={() => handleChg({
                  id: 47,
                  name: "Product 2",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1779406165834-662d6fd9f8f7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fHw%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 47,
                  name: "Product 2",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1779406165834-662d6fd9f8f7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fHw%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 3 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://plus.unsplash.com/premium_photo-1689371958019-cf543b5cd1b3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29tZW4lMjBzaG9ydHN8ZW58MHx8MHx8fDA%3D"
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
                3,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChg({
                  id: 48,
                  name: "Product 3",
                  price: 3000,
                  image: "https://plus.unsplash.com/premium_photo-1689371958019-cf543b5cd1b3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29tZW4lMjBzaG9ydHN8ZW58MHx8MHx8fDA%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 48,
                  name: "Product 3",
                  price: 3000,
                  image: "https://plus.unsplash.com/premium_photo-1689371958019-cf543b5cd1b3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29tZW4lMjBzaG9ydHN8ZW58MHx8MHx8fDA%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

        </div>

        {/* SECOND ROW */}
        <div
          className="grp66"
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >

          {/* PRODUCT 4 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://plus.unsplash.com/premium_photo-1719306280448-1e012d998bbd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8"
              className="card-img-top"
              alt="Product 4"
              style={{ height: "400px", objectFit: "cover" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                3,500
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChg({
                  id: 49,
                  name: "Product 4",
                  price: 3500,
                  image: "https://plus.unsplash.com/premium_photo-1719306280448-1e012d998bbd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfH8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 49,
                  name: "Product 4",
                  price: 3500,
                  image: "https://plus.unsplash.com/premium_photo-1719306280448-1e012d998bbd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfH8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 5 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1693989248322-bdfa790f1b9a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="card-img-top"
              alt="Product 5"
              style={{ height: "400px", objectFit: "cover" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                1,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChg({
                  id: 66,
                  name: "Product 6",
                  price: 1000,
                  image: "https://images.unsplash.com/photo-1693989248322-bdfa790f1b9a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 66,
                  name: "Product 6",
                  price: 1000,
                  image: "https://images.unsplash.com/photo-1693989248322-bdfa790f1b9a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 6 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1710296527252-38efc0aa48a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="card-img-top"
              alt="Product 6"
              style={{ height: "400px", objectFit: "cover" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                1,500
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleChg({
                  id: 51,
                  name: "Product 6",
                  price: 1500,
                  image: "https://images.unsplash.com/photo-1710296527252-38efc0aa48a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8MHx8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 51,
                  name: "Product 6",
                  price: 1500,
                  image: "https://images.unsplash.com/photo-1710296527252-38efc0aa48a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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

export default Product7;
