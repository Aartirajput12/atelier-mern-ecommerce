
import React from 'react';
import { useNavigate } from "react-router-dom";

const Product4 = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleClick = (product) => {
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
      <style>{`
  /* PRODUCT ROWS */
  .grp11,
  .grp22 {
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
  .grp11 .card,
  .grp22 .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: none;
  }

  /* PRODUCT IMAGES */
  .grp11 .card-img-top,
  .grp22 .card-img-top,
  .grp11 .product-img,
  .grp22 .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover;
  }

  /* CARD BODY */
  .grp11 .card-body,
  .grp22 .card-body {
    padding: 18px;
    height: auto !important;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRODUCT PRICE */
  .grp11 .card-title,
  .grp22 .card-title {
    color: #7b263a;
    font-size: 19px;
    font-weight: 600;
    margin: 0 0 17px;
  }

  /* RUPEE ICON */
  .grp11 .card-title img,
  .grp22 .card-title img {
    height: 18px !important;
    width: auto;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* BUTTONS */
  .grp11 .card-body button,
  .grp22 .card-body button {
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
  .grp11 .card-body button:first-of-type,
  .grp22 .card-body button:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .grp11 .card-body button:last-of-type,
  .grp22 .card-body button:last-of-type {
    background: #7b263a !important;
    color: #fff !important;
    margin-left: 8px !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .grp11,
    .grp22 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 4%;
    }

    .grp11 .card-img-top,
    .grp22 .card-img-top {
      height: 350px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .grp11,
    .grp22 {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 0 15px;
      margin-top: 22px;
    }

    .grp11 .card,
    .grp22 .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .grp11 .card-img-top,
    .grp22 .card-img-top {
      height: 350px !important;
    }

    .grp11 .card-body,
    .grp22 .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .grp11,
    .grp22 {
      padding: 0 10px;
      gap: 18px;
    }

    .grp11 .card-img-top,
    .grp22 .card-img-top {
      height: 300px !important;
    }

    .grp11 .card-body button,
    .grp22 .card-body button {
      font-size: 12px;
      padding: 10px 3px;
    }
  }
`}</style>

      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Short Dresses Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        <div
          className="grp22"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px"
          }}
        >

          {/* PRODUCT 1 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"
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
                2,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClick({
                  id: 27,
                  name: "Product 6",
                  price: 2000,
                  image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 27,
                  name: "Product 6",
                  price: 2000,
                  image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 2 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                6,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClick({
                  id: 28,
                  name: "Product 6",
                  price: 6000,
                  image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 28,
                  name: "Product 6",
                  price: 6000,
                  image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 3 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1625216278474-0a67fe637e14?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fHw%3D"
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
                onClick={() => handleClick({
                  id: 29,
                  name: "Product 6",
                  price: 4000,
                  image: "https://images.unsplash.com/photo-1625216278474-0a67fe637e14?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fHw%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 29,
                  name: "Product 6",
                  price: 4000,
                  image: "https://images.unsplash.com/photo-1625216278474-0a67fe637e14?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fHw%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div
          className="grp11"
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >

          {/* PRODUCT 4 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1746730921458-13e3fb521d10?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                onClick={() => handleClick({
                  id: 30,
                  name: "Product 6",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1746730921458-13e3fb521d10?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 30,
                  name: "Product 6",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1746730921458-13e3fb521d10?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 5 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1713998293707-a3d2d6ca2961?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                4,500
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClick({
                  id: 31,
                  name: "Product 6",
                  price: 4500,
                  image: "https://images.unsplash.com/photo-1713998293707-a3d2d6ca2961?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 31,
                  name: "Product 6",
                  price: 4500,
                  image: "https://images.unsplash.com/photo-1713998293707-a3d2d6ca2961?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 6 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1626008664056-9f541ee8a221?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                6,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClick({
                  id: 32,
                  name: "Product 6",
                  price: 6000,
                  image: "https://images.unsplash.com/photo-1626008664056-9f541ee8a221?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 32,
                  name: "Product 6",
                  price: 6000,
                  image: "https://images.unsplash.com/photo-1626008664056-9f541ee8a221?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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

export default Product4;


