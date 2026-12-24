
import React from "react";
import { useNavigate } from "react-router-dom";

const Product1 = ({ cartItems = [], setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleAdd = (product) => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/Sign");
      return;
    }

    const alreadyAdded = cartItems.find(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {
      return;
    }

    setCartItems((prev) => [
      ...prev,
      {
        ...product,
        quantity: 1,
      },
    ]);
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
  /* MAIN PRODUCT SECTION */
  .product1-page {
    width: 100%;
    padding: 40px 5%;
    box-sizing: border-box;
    background: #fff;
  }

  /* PRODUCT ROWS */
  .grp8,
  .grp9 {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
    width: 100%;
    max-width: 1250px;
    margin: 30px auto;
    padding: 0;
    box-sizing: border-box;
    align-items: stretch;
  }

  /* PRODUCT CARDS */
  .grp8 .card,
  .grp9 .card {
    width: 100% !important;
    min-width: 0;
    height: 100%;
    margin: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.04);
    transition: none !important;
  }

  /* PRODUCT IMAGES */
  .grp8 .card-img-top,
  .grp9 .card-img-top,
  .grp8 .product-img,
  .grp9 .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover !important;
    border-radius: 0;
    transition: none !important;
  }

  /* CARD BODY */
  .grp8 .card-body,
  .grp9 .card-body {
    min-height: 115px;
    height: auto !important;
    padding: 18px 14px;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRICE */
  .grp8 .card-title,
  .grp9 .card-title {
    color: #7b263a;
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 16px;
  }

  /* RUPEE ICON */
  .grp8 .card-title img,
  .grp9 .card-title img {
    width: 17px;
    height: 17px !important;
    object-fit: contain;
    margin-right: 5px;
    vertical-align: middle;
  }

  /* BUTTONS */
  .grp8 .card-body .btn-primary,
  .grp9 .card-body .btn-primary {
    display: inline-block;
    width: calc(50% - 6px);
    min-height: 42px;
    padding: 10px 5px;
    margin: 0 !important;
    border: 1px solid #7b263a !important;
    border-radius: 0;
    background: #fff !important;
    color: #7b263a !important;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    box-sizing: border-box;
    box-shadow: none !important;
    transition: none !important;
  }

  /* ADD TO CART BUTTON */
  .grp8 .card-body .btn-primary:first-of-type,
  .grp9 .card-body .btn-primary:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW BUTTON */
  .grp8 .card-body .btn-primary:last-of-type,
  .grp9 .card-body .btn-primary:last-of-type {
    margin-left: 8px !important;
    background: #7b263a !important;
    color: #fff !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .grp8,
    .grp9 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 10px;
    }

    .grp8 .card-img-top,
    .grp9 .card-img-top,
    .grp8 .product-img,
    .grp9 .product-img {
      height: 320px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .product1-page {
      padding: 25px 14px;
    }

    .grp8,
    .grp9 {
      grid-template-columns: 1fr;
      gap: 22px;
      margin: 22px auto;
      padding: 0;
    }

    .grp8 .card,
    .grp9 .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .grp8 .card-img-top,
    .grp9 .card-img-top,
    .grp8 .product-img,
    .grp9 .product-img {
      height: 350px !important;
    }

    .grp8 .card-body,
    .grp9 .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .grp8,
    .grp9 {
      padding: 0 5px;
      gap: 18px;
    }

    .grp8 .card-img-top,
    .grp9 .card-img-top,
    .grp8 .product-img,
    .grp9 .product-img {
      height: 300px !important;
    }

    .grp8 .card-body .btn-primary,
    .grp9 .card-body .btn-primary {
      font-size: 12px;
      padding: 9px 3px;
    }
  }
`}</style>
      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Tops Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        <div
          className="grp9"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px",
          }}
        >

          {/* PRODUCT 1 */}
 <div className="card" style={{ width: "25rem" }}>  <img src="https://plus.unsplash.com/premium_photo-1689371956254-1a8adca96b78?w=900&auto=format&fit=crop&q=60"className="card-img-top" alt="Product 1" style={{ height: "400px", objectFit: "cover" }}/>
 <div className="card-body" style={{height:"50px"}}> <h5 className="card-title">
 <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px" }} alt="Rupee"/>2000</h5>
  <button className="btn btn-primary" onClick={() => handleAdd({id: 9,name: "Product 1",price: 2000,image: "https://plus.unsplash.com/premium_photo-1689371956254-1a8adca96b78?w=900&auto=format&fit=crop&q=60",})} > Add to Cart</button>
 <button className="btn btn-primary"style={{ marginLeft: "10px" }}onClick={() => handleBuyNow({id: 9,name: "Product 1", price: 2000, image: "https://plus.unsplash.com/premium_photo-1689371956254-1a8adca96b78?w=900&auto=format&fit=crop&q=60",})} > Buy Now</button>
  </div> </div>


          {/* PRODUCT 2 */}
 <div className="card" style={{ width: "25rem" }}>
 <img src="https://plus.unsplash.com/premium_photo-1669824377759-a5c2760ffec5?w=900&auto=format&fit=crop&q=60" className="card-img-top"alt="Product 2"style={{ height: "400px", objectFit: "cover" }} />
 <div className="card-body"><h5 className="card-title">
<img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"style={{ height: "20px" }}alt="Rupee"/>2500</h5>

 <button className="btn btn-primary"onClick={() => handleAdd({id: 10,name: "Product 2",price: 2500,image: "https://plus.unsplash.com/premium_photo-1669824377759-a5c2760ffec5?w=900&auto=format&fit=crop&q=60", })} > Add to Cart </button>
<button className="btn btn-primary"style={{ marginLeft: "10px" }} onClick={() =>handleBuyNow({id: 10,name: "Product 2",price: 2500, image: "https://plus.unsplash.com/premium_photo-1669824377759-a5c2760ffec5?w=900&auto=format&fit=crop&q=60",
  }) } >Buy Now</button></div></div>


          {/* PRODUCT 3 */}
<div className="card" style={{ width: "25rem" }}>
<img src="https://plus.unsplash.com/premium_photo-1771426603570-2e465f8b43b9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8" className="card-img-top" alt="Product 3"style={{ height: "400px", objectFit: "cover" }} />
<div className="card-body"> <h5 className="card-title">
  <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px" }}alt="Rupee" />3000</h5>
<button  className="btn btn-primary" onClick={() => handleAdd({ id: 11,name: "Product 3",  price: 3000, image: "https://plus.unsplash.com/premium_photo-1771426603570-2e465f8b43b9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8", }) }>Add to Cart</button>
 <button className="btn btn-primary" style={{ marginLeft: "10px" }}onClick={() =>
 handleBuyNow({id: 11, name: "Product 3", price: 3000,image: "https://plus.unsplash.com/premium_photo-1771426603570-2e465f8b43b9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8",  })}>
 Buy Now </button> </div> </div></div>

        
        
        <div className="grp8">

          {/* PRODUCT 4 */}
 <div className="card">
 <img src="https://plus.unsplash.com/premium_photo-1673757104327-92bf184d521a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY3fHx8ZW58MHx8fHx8"className="card-img-top product-img" alt="Product 4"/>
 <div className="card-body"> <h5 className="card-title"></h5>
 <button className="btn btn-primary" onClick={() => handleAdd({ id: 12, name: "Product 4",price: 4000, image: "https://plus.unsplash.com/premium_photo-1673757104327-92bf184d521a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY3fHx8ZW58MHx8fHx8", }) }> Add to Cart </button>
 <button className="btn btn-primary" style={{ marginLeft: "10px" }}
 onClick={() => handleBuyNow({id: 12, name: "Product 4", price: 4000, image: "https://plus.unsplash.com/premium_photo-1673757104327-92bf184d521a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY3fHx8ZW58MHx8fHx8",
}) } > Buy Now </button></div> </div>

          {/* PRODUCT 5 */}
 <div className="card">
 <img src="https://plus.unsplash.com/premium_photo-1729095332173-873d625bc8ff?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDcyfHx8ZW58MHx8fHx8"className="card-img-top product-img" alt="Product 5"/>
 <div className="card-body"> <h5 className="card-title">
  <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px" }} alt="Rupee"/>5000</h5>
 <button className="btn btn-primary"onClick={() =>handleAdd({ id: 13 ,name: "Product 5", price: 5000, image: "https://plus.unsplash.com/premium_photo-1729095332173-873d625bc8ff?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDcyfHx8ZW58MHx8fHx8", })  }> Add to Cart </button>
<button className="btn btn-primary"style={{ marginLeft: "10px" }}onClick={() => handleBuyNow({id: 13,name: "Product 5", price: 5000,image: "https://plus.unsplash.com/premium_photo-1729095332173-873d625bc8ff?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDcyfHx8ZW58MHx8fHx8",
})} >Buy Now </button> </div></div>

          {/* PRODUCT 6 */}
 <div className="card">
<img src="https://images.unsplash.com/photo-1649327797448-6b693a179ebe?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDgzfHx8ZW58MHx8fHx8" className="card-img-top product-img"alt="Product 6"/>
<div className="card-body"> <h5 className="card-title">
 <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"style={{ height: "20px" }}alt="Rupee"/>6000</h5>
<button className="btn btn-primary"onClick={() => handleAdd({ id: 14, name: "Product 6",price: 6000,image: "https://images.unsplash.com/photo-1649327797448-6b693a179ebe?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDgzfHx8MHx8fHx8",  })} > Add to Cart </button>
<button className="btn btn-primary" style={{ marginLeft: "10px" }}
 onClick={() => handleBuyNow({ id: 14, name: "Product 6",price: 6000,image: "https://images.unsplash.com/photo-1649327797448-6b693a179ebe?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDgzfHx8fHx8", }) }> Buy Now</button>
 </div></div> </div> </div>
    </>
  );
};

export default Product1;
