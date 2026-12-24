
import React from 'react';
import { useNavigate } from "react-router-dom";

const Product3 = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleCart = (product) => {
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
  .gr,
  .grp {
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
  .gr .card,
  .grp .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: none;
  }

  /* PRODUCT IMAGES */
  .gr .card-img-top,
  .grp .card-img-top,
  .gr .product-img,
  .grp .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover;
  }

  /* CARD BODY */
  .gr .card-body,
  .grp .card-body {
    padding: 18px;
    height: auto !important;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRODUCT PRICE */
  .gr .card-title,
  .grp .card-title {
    color: #7b263a;
    font-size: 19px;
    font-weight: 600;
    margin: 0 0 17px;
  }

  /* RUPEE ICON */
  .gr .card-title img,
  .grp .card-title img {
    height: 18px !important;
    width: auto;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* BUTTONS */
  .gr .card-body button,
  .grp .card-body button {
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
  .gr .card-body button:first-of-type,
  .grp .card-body button:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .gr .card-body button:last-of-type,
  .grp .card-body button:last-of-type {
    background: #7b263a !important;
    color: #fff !important;
    margin-left: 8px !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .gr,
    .grp {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 4%;
    }

    .gr .card-img-top,
    .grp .card-img-top {
      height: 350px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .gr,
    .grp {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 0 15px;
      margin-top: 22px;
    }

    .gr .card,
    .grp .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .gr .card-img-top,
    .grp .card-img-top {
      height: 350px !important;
    }

    .gr .card-body,
    .grp .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .gr,
    .grp {
      padding: 0 10px;
      gap: 18px;
    }

    .gr .card-img-top,
    .grp .card-img-top {
      height: 300px !important;
    }

    .gr .card-body button,
    .grp .card-body button {
      font-size: 12px;
      padding: 10px 3px;
    }
  }
`}</style>

      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Lehnga Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        <div
          className="gr"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px"
          }}
        >

          {/* PRODUCT 1 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1722627813009-f1169e6334bc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGVobmdhfGVufDB8fDB8fHww"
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
                14,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleCart({
                  id: 21,
                  name: "Product 6",
                  price: 20000,
                  image: "https://images.unsplash.com/photo-1722627813009-f1169e6334bc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGVobmdhfGVufDB8fDB8fHww"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 21,
                  name: "Product 6",
                  price: 20000,
                  image: "https://images.unsplash.com/photo-1722627813009-f1169e6334bc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGVobmdhfGVufDB8fDB8fHww"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 2 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1649930308240-0a4ae421ff77?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDk0fHx8ZW58MHx8fHx8"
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
                15,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleCart({
                  id: 22,
                  name: "Product 6",
                  price: 15000,
                  image: "https://images.unsplash.com/photo-1649930308240-0a4ae421ff77?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDk0fHx8ZW58MHx8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 22,
                  name: "Product 6",
                  price: 15000,
                  image: "https://images.unsplash.com/photo-1649930308240-0a4ae421ff77?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDk0fHx8ZW58MHx8fHx8"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 3 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D"
              className="card-img-top"
              alt="Product 3"
              style={{ height: "400px", objectFit: "cover" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                9,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleCart({
                  id: 23,
                  name: "Product 6",
                  price: 9000,
                  image: "https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 23,
                  name: "Product 6",
                  price: 9000,
                  image: "https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div
          className="grp"
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >

          {/* PRODUCT 4 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1672985352559-e76417a8ea76?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0Mnx8fGVufDB8fHx8fA%3D%3D"
              className="card-img-top product-img"
              alt="Product 4"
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
                onClick={() => handleCart({
                  id: 24,
                  name: "Product 6",
                  price: 6000,
                  image: "https://images.unsplash.com/photo-1672985352559-e76417a8ea76?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0Mnx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 24,
                  name: "Product 6",
                  price: 6000,
                  image: "https://images.unsplash.com/photo-1672985352559-e76417a8ea76?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 5 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1733937111165-36efb3ded769?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
              className="card-img-top product-img"
              alt="Product 5"
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                18,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleCart({
                  id: 25,
                  name: "Product 6",
                  price: 18000,
                  image: "https://images.unsplash.com/photo-1733937111165-36efb3ded769?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 25,
                  name: "Product 6",
                  price: 18000,
                  image: "https://images.unsplash.com/photo-1733937111165-36efb3ded769?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 6 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1787831399008-bfcf54604470?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
              className="card-img-top product-img"
              alt="Product 6"
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px" }}
                  alt="Rupee"
                />
                16,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleCart({
                  id: 26,
                  name: "Product 6",
                  price: 16000,
                  image: "https://images.unsplash.com/photo-1787831399008-bfcf54604470?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 26,
                  name: "Product 6",
                  price: 16000,
                  image: "https://images.unsplash.com/photo-1787831399008-bfcf54604470?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx8MHx8fA%3D%3D"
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

export default Product3;
