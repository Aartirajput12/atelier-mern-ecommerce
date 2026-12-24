
import React from 'react';
import { useNavigate } from "react-router-dom";

const Product6 = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleClk = (product) => {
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
  .grp888,
  .grp999 {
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
  .grp888 .card,
  .grp999 .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: none;
  }

  /* PRODUCT IMAGES */
  .grp888 .card-img-top,
  .grp999 .card-img-top,
  .grp888 .product-img,
  .grp999 .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover;
  }

  /* CARD BODY */
  .grp888 .card-body,
  .grp999 .card-body {
    padding: 18px;
    height: auto !important;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRODUCT PRICE */
  .grp888 .card-title,
  .grp999 .card-title {
    color: #7b263a;
    font-size: 19px;
    font-weight: 600;
    margin: 0 0 17px;
  }

  /* RUPEE ICON */
  .grp888 .card-title img,
  .grp999 .card-title img {
    height: 18px !important;
    width: auto;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* BUTTONS */
  .grp888 .card-body button,
  .grp999 .card-body button {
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
  .grp888 .card-body button:first-of-type,
  .grp999 .card-body button:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .grp888 .card-body button:last-of-type,
  .grp999 .card-body button:last-of-type {
    background: #7b263a !important;
    color: #fff !important;
    margin-left: 8px !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .grp888,
    .grp999 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 4%;
    }

    .grp888 .card-img-top,
    .grp999 .card-img-top {
      height: 350px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .grp888,
    .grp999 {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 0 15px;
      margin-top: 22px;
    }

    .grp888 .card,
    .grp999 .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .grp888 .card-img-top,
    .grp999 .card-img-top {
      height: 350px !important;
    }

    .grp888 .card-body,
    .grp999 .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .grp888,
    .grp999 {
      padding: 0 10px;
      gap: 18px;
    }

    .grp888 .card-img-top,
    .grp999 .card-img-top {
      height: 300px !important;
    }

    .grp888 .card-body button,
    .grp999 .card-body button {
      font-size: 12px;
      padding: 10px 3px;
    }
  }
`}</style>

      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Ethnic wear Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        {/* FIRST ROW */}
        <div
          className="grp999"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px"
          }}
        >

          {/* PRODUCT 1 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1756483510774-a3a100ce8fc9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1Mnx8fGVufDB8fHx8fA%3D%3D"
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
                3,000
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClk({
                  id: 40,
                  name: "Product 1",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1756483510774-a3a100ce8fc9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1Mnx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 40,
                  name: "Product 1",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1756483510774-a3a100ce8fc9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1Mnx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 2 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1756483511246-12ae36997a1b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIzfHx8ZW58MHx8fHx8"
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
                4,500
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClk({
                  id: 41,
                  name: "Product 2",
                  price: 4500,
                  image: "https://images.unsplash.com/photo-1756483511246-12ae36997a1b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIzfHx8ZW58MHx8fHx8"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 41,
                  name: "Product 2",
                  price: 4500,
                  image: "https://images.unsplash.com/photo-1756483511246-12ae36997a1b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 3 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1638457130797-ce36c8dbe3dd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D"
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
                onClick={() => handleClk({
                  id: 42,
                  name: "Product 3",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1638457130797-ce36c8dbe3dd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fHx8fHw%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 42,
                  name: "Product 3",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1638457130797-ce36c8dbe3dd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fHx8fHw%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

        </div>

        {/* SECOND ROW */}
        <div
          className="grp888"
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >

          {/* PRODUCT 4 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1649140334873-3d8823e5ce40?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI3fHx8ZW58MHx8fHx8"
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
                onClick={() => handleClk({
                  id: 65,
                  name: "Product 4",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1649140334873-3d8823e5ce40?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 65,
                  name: "Product 4",
                  price: 3000,
                  image: "https://images.unsplash.com/photo-1649140334873-3d8823e5ce40?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 5 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1733731402869-57e0cce24aea?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                4,500
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClk({
                  id: 44,
                  name: "Product 5",
                  price: 4500,
                  image: "https://images.unsplash.com/photo-1733731402869-57e0cce24aea?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 44,
                  name: "Product 5",
                  price: 4500,
                  image: "https://images.unsplash.com/photo-1733731402869-57e0cce24aea?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* PRODUCT 6 */}
          <div className="card" style={{ width: "25rem" }}>
            <img
              src="https://images.unsplash.com/photo-1756483502814-fd570db8d4c7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
                3,500
              </h5>

              <button
                className="btn btn-primary"
                onClick={() => handleClk({
                  id: 45,
                  name: "Product 6",
                  price: 3500,
                  image: "https://images.unsplash.com/photo-1756483502814-fd570db8d4c7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                })}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-primary"
                style={{ marginLeft: "10px" }}
                onClick={() => handleBuyNow({
                  id: 45,
                  name: "Product 6",
                  price: 3500,
                  image: "https://images.unsplash.com/photo-1756483502814-fd570db8d4c7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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

export default Product6;
