
import { useNavigate } from "react-router-dom";

const Product2 = ({ cartItems = [], setCartItems }) => {
  const navigate = useNavigate();

  // ADD TO CART
  const handleAd = (product) => {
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
  .grp44,
  .grp55 {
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
  .grp44 .card,
  .grp55 .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee;
    border-radius: 0;
    background: #fff;
    overflow: hidden;
    box-shadow: none;
  }

  /* PRODUCT IMAGES */
  .grp44 .card-img-top,
  .grp55 .card-img-top,
  .grp44 .product-img,
  .grp55 .product-img {
    display: block;
    width: 100% !important;
    height: 340px !important;
    object-fit: cover;
  }

  /* CARD BODY */
  .grp44 .card-body,
  .grp55 .card-body {
    padding: 18px;
    height: auto !important;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRODUCT PRICE */
  .grp44 .card-title,
  .grp55 .card-title {
    color: #7b263a;
    font-size: 19px;
    font-weight: 600;
    margin: 0 0 17px;
  }

  /* BUTTONS */
  .grp44 .card-body button,
  .grp55 .card-body button {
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
  .grp44 .card-body button:first-of-type,
  .grp55 .card-body button:first-of-type {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .grp44 .card-body button:last-of-type,
  .grp55 .card-body button:last-of-type {
    background: #7b263a !important;
    color: #fff !important;
    margin-left: 8px !important;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .grp44,
    .grp55 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
      padding: 0 4%;
    }

    .grp44 .card-img-top,
    .grp55 .card-img-top {
      height: 350px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .grp44,
    .grp55 {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 0 15px;
      margin-top: 22px;
    }

    .grp44 .card,
    .grp55 .card {
      width: 100% !important;
      max-width: 400px;
      margin: 0 auto;
    }

    .grp44 .card-img-top,
    .grp55 .card-img-top {
      height: 350px !important;
    }

    .grp44 .card-body,
    .grp55 .card-body {
      padding: 16px 12px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .grp44,
    .grp55 {
      padding: 0 10px;
      gap: 18px;
    }

    .grp44 .card-img-top,
    .grp55 .card-img-top {
      height: 300px !important;
    }

    .grp44 .card-body button,
    .grp55 .card-body button {
      font-size: 12px;
      padding: 10px 3px;
    }
  }
`}</style>

      <div style={{ backgroundColor: "rgba(147, 143, 143, 0.12)" }}>
  <div className="winter-page-heading">
        <p>ATELIER</p>
        <h1>Dresses Collection</h1>
        <span>
          Your wardrobe deserves something beautiful.
        </span>
      </div>
        <div
          className="grp55"
          style={{
            display: "flex",
            justifyContent: "space-around",
            paddingTop: "30px",
          }}
        >

          {/* PRODUCT 1 */}
          <div className="card" style={{ width: "25rem" }}>
            <img src="https://images.unsplash.com/photo-1633077705107-8f53a004218f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29tZW4lMjBkcmVzc2VzfGVufDB8fDB8fHww" className="card-img-top"  alt="Product 1" style={{ height: "400px", objectFit: "cover" }} />

  <div className="card-body">  <h5 className="card-title">₹3000</h5>

 <button className="btn btn-primary"  onClick={() =>
 handleAd({id: 15, name: "Product 1",price: 3000,image: "https://images.unsplash.com/photo-1633077705107-8f53a004218f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29tZW4lMjBkcmVzc2VzfGVufDB8fDB8fHww", }) } >
                Add to Cart </button>

   <button className="btn btn-primary" style={{ marginLeft: "10px" }} onClick={() =>
  handleBuyNow({id: 15,name: "Product 1",price: 3000,image: "https://images.unsplash.com/photo-1633077705107-8f53a004218f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29tZW4lMjBkcmVzc2VzfGVufDB8fDB8fHww", })} >
                Buy Now</button> </div></div>


          {/* PRODUCT 2 */}
    <div className="card" style={{ width: "25rem" }}>
    <img src="https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D"className="card-img-top"alt="Product 2" style={{ height: "400px", objectFit: "cover" }} />

 <div className="card-body"> <h5 className="card-title">₹4000</h5>
 <button className="btn btn-primary"
 onClick={() => handleAd({  id: 16, name: "Product 2", price: 4000,image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D", }) } > Add to Cart  </button>

<button className="btn btn-primary" style={{ marginLeft: "10px" }}
 onClick={() =>
 handleBuyNow({ id: 16, name: "Product 2",price: 4000,image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D", }) } > Buy Now </button>
            </div></div>
            

          {/* PRODUCT 3 */}
          <div className="card" style={{ width: "25rem" }}>
            <img src="https://plus.unsplash.com/premium_photo-1673964714709-05e0c1a3a745?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvbWVuJTIwZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D" className="card-img-top"alt="Product 3" style={{ height: "400px", objectFit: "cover" }} />

<div className="card-body"> <h5 className="card-title">₹12000</h5>
 <button className="btn btn-primary"
 onClick={() => handleAd({ id: 17, name: "Product 3",  price: 12000, image: "https://plus.unsplash.com/premium_photo-1673964714709-05e0c1a3a745?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvbWVuJTIwZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D", }) } >  Add to Cart </button>

  <button className="btn btn-primary"style={{ marginLeft: "10px" }}onClick={() =>
  handleBuyNow({ id: 17, name: "Product 3", price: 12000, image: "https://plus.unsplash.com/premium_photo-1673964714709-05e0c1a3a745?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvbWVuJTIwZHJlc3Nlc3xlbnwwfHwwfHx8MA%3D%3D", }) } > Buy Now</button>
            </div></div>  </div>

        {/* SECOND ROW */}
        <div className="grp44"style={{ display: "flex",  justifyContent: "space-around", marginTop: "30px", }} >

          {/* PRODUCT 4 */}
          <div className="card" style={{ width: "25rem" }}>
 <img src="https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D" className="card-img-top" alt="Product 4"  style={{ height: "400px", objectFit: "cover" }} />

      <div className="card-body"> <h5 className="card-title">₹2000</h5>
  <button className="btn btn-primary"
    onClick={() =>
 handleAd({ id: 18, name: "Product 4", price: 2000, image: "https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D", }) } >Add to Cart</button>

       <button className="btn btn-primary" style={{ marginLeft: "10px" }}
        onClick={() => handleBuyNow({ id: 18,name: "Product 4", price: 2000, image: "https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D", })  }  >  Buy Now</button>
            </div>  </div>


          {/* PRODUCT 5 */}
          <div className="card" style={{ width: "25rem" }}>
            <img src="https://images.unsplash.com/photo-1715852700550-6436320162e6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D" className="card-img-top" alt="Product 5" style={{ height: "400px", objectFit: "cover" }} />

            <div className="card-body">  <h5 className="card-title">₹6000</h5>

<button  className="btn btn-primary"
 onClick={() =>  handleAd({  id: 19,name: "Product 5",   price: 6000,    image: "https://images.unsplash.com/photo-1715852700550-6436320162e6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D", })}>Add to Cart</button>

         <button
    className="btn btn-primary"  style={{ marginLeft: "10px" }}
    onClick={() =>handleBuyNow({ id: 19,name: "Product 5", price: 6000,  image: "https://images.unsplash.com/photo-1715852700550-6436320162e6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D",
                  }) }>   Buy Now </button> </div> </div>



          {/* PRODUCT 6 */}
          <div className="card" style={{ width: "25rem" }}>
            <img src="https://plus.unsplash.com/premium_photo-1671576642314-11a11284ea36?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D"  className="card-img-top"  alt="Product 6" style={{ height: "400px", objectFit: "cover" }} />

            <div className="card-body"><h5 className="card-title">₹3500</h5>

        <button className="btn btn-primary"
 onClick={() => handleAd({ id: 20, name: "Product 6", price: 3500, image: "https://plus.unsplash.com/premium_photo-1671576642314-11a11284ea36?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D",  })}  >  Add to Cart </button>

              <button  className="btn btn-primary" style={{ marginLeft: "10px" }}
 onClick={() =>handleBuyNow({ id: 20,  name: "Product 6", price: 3500,
                    image: "https://plus.unsplash.com/premium_photo-1671576642314-11a11284ea36?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGRyZXNzZXN8ZW58MHx8MHx8fDA%3D",}) }  > Buy Now </button>
            </div></div>

  </div>
 </div>
    </>
  );
};

export default Product2;
