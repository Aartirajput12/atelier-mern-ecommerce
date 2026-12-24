// import React from "react";
//  import { NavLink } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
//   const Cards25 = ({ cartItems, setCartItems }) => {
//      const navigate = useNavigate();
//      const handleAddToCart = (product) => {
//       const token = localStorage.getItem("authToken");

//       if (!token) {
//         navigate("/Sign");
//         return;
//       }

//       const alreadyAdded = cartItems.find((item) => item.id === product.id);
//       if (alreadyAdded) {
//         alert("This product is already in your cart.");
//         return;
//       }

//       setCartItems((previous) => [...previous, { ...product, quantity: 1 }]);
//       alert("Product added to cart.");
//     };


//             return ( 
//             <> 
//             {/* RESPONSIVE CSS */}
//  <style> {` .gp1, .grp9 { display: flex; justify-content: space-around; gap: 20px; margin-top: 30px; flex-wrap: wrap; } 
//  .gp1 .card, .grp9 .card { width: 25rem; } .product-img { width: 100%; height: 400px; object-fit: cover; }
//   .product-buttons { display: flex; gap: 10px; flex-wrap: wrap; } 
  
//   /* TABLET */ @media (max-width: 992px) { .gp1, .grp9 { justify-content: center; gap: 20px; padding: 0 15px; } 
//   .gp1 .card, .grp9 .card { width: 45% !important; } .product-img { height: 350px !important; } } 

//   /* MOBILE */
// @media (max-width: 576px) {

//   .gp1,
//   .grp9 {
//     display: flex !important;
//     flex-direction: column !important;
//     align-items: center !important;
//     justify-content: center !important;
//     gap: 20px !important;
//     padding: 0 15px;
//   }

//   .gp1 .card,
//   .grp9 .card {
//     width: 100% !important;
//     max-width: 400px;
//   }

//   .product-img {
//     height: 350px !important;
//   }

//   /* BUTTONS SAME ROW */
//   .product-buttons {
//     display: flex !important;
//     flex-direction: row !important;
//     flex-wrap: nowrap !important;
//     gap: 10px !important;
//     width: 100%;
//   }

//   .product-buttons .btn {
//     width: auto !important;
//     margin-left: 0 !important;
//     flex: 1;
//   }

//   .product-buttons a {
//     width: auto !important;
//     flex: 1;
//   }

//   .product-buttons a .btn {
//     width: 100%;
//     margin-left: 0 !important;
//   }
// }
    
//     /* SMALL MOBILE */ @media (max-width: 375px) 
//     { .gp1, .grp9 { padding: 0 10px; } .gp1 .card, .grp9 .card { width: 100% !important; }
//       .product-img { height: 300px !important; } } `}
//        </style>

//         <h3 style={{ textAlign: "center", marginTop: "10px", }} >New Arrivals </h3>

//             {/* FIRST ROW */} 
//             <div className="gp1" style={{ display: "flex", justifyContent: "space-around", marginTop: "10px", }} > 

// {/* PRODUCT 1 */} 
// <div className="card"> 
// <img src="https://images.unsplash.com/photo-1727535726705-b2aa71327c1c?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 1" /> 
//  <div className="card-body"> 
// <h5 className="card-title">
//    <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 2,000 </h5>
// <div className="product-buttons">
//    <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 1, price: 2000, image: "https://images.unsplash.com/photo-1727535726705-b2aa71327c1c?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button> 
//              <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> </NavLink> </div> </div> </div> 
             
//  {/* PRODUCT 2 */}
//   <div className="card"> 
//     <img src="https://images.unsplash.com/photo-1768803968271-06b01687c53b?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 2" /> 
    
//     <div className="card-body">
//        <h5 className="card-title"> <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 4,000 </h5>
//         <div className="product-buttons">
//            <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 2, price: 4000, image: "https://images.unsplash.com/photo-1768803968271-06b01687c53b?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button>
//             <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> 
//             </NavLink> </div> </div> </div>
            

// {/* PRODUCT 3 */}
//           <div className="card">
//  <img src="https://images.unsplash.com/photo-1745482039058-92017fb981cf?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 3" />
//   <div className="card-body">
//      <h5 className="card-title">
//        <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 10,000 </h5>
//         <div className="product-buttons"> 
//           <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 3, price: 10000, image: "https://images.unsplash.com/photo-1745482039058-92017fb981cf?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button> 
//           <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> </NavLink>
//            </div> </div> </div> 
           

// {/* PRODUCT 4 */} 
//            <div className="card"> 
//             <img src="https://images.unsplash.com/photo-1765229277675-b8466891e689?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 4" />
//              <div className="card-body"> 
//               <h5 className="card-title">
//                  <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 15,000 </h5>
//                   <div className="product-buttons"> <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 4, price: 15000, image: "https://images.unsplash.com/photo-1765229277675-b8466891e689?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button>
//                    <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> </NavLink> 
//                    </div> </div> </div> </div> 
                   
//          {/* SECOND ROW */}
//       <div className="grp9" style={{ display: "flex", justifyContent: "space-around", marginTop: "30px", }} >

//  {/* PRODUCT 5 */}
//   <div className="card"> 
//     <img src="https://images.unsplash.com/photo-1756699066165-dfa46a13288d?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 5" /> 
//     <div className="card-body">
//        <h5 className="card-title">
//          <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 6,000 </h5> <div className="product-buttons">
//            <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 5, price: 6000, image: "https://images.unsplash.com/photo-1756699066165-dfa46a13288d?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button>
//             <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> </NavLink>
//              </div> </div> </div>
             

//     {/* PRODUCT 6 */} 
//          <div className="card"> 
//       <img src="https://images.unsplash.com/photo-1721182420935-29bfb69dd26c?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 6" /> 
//       <div className="card-body">
//         <h5 className="card-title"> 
//       <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 5,000 </h5> <div className="product-buttons">
//    <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 6, price: 5000, image: "https://images.unsplash.com/photo-1721182420935-29bfb69dd26c?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button> 
//              <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> </NavLink>
//  </div> </div> </div>
                       
                       
// {/* PRODUCT 7 */} 
// <div className="card">
//    <img src="https://images.unsplash.com/photo-1786053804264-afe55c3ffe47?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 7" /> 
//    <div className="card-body">
//      <h5 className="card-title">
      
//        <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 4,000 </h5>
//         <div className="product-buttons"> <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 7, price: 4000, image: "https://images.unsplash.com/photo-1786053804264-afe55c3ffe47?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button>
//          <NavLink to="/Form"> 
//         <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button>
//          </NavLink> 
//          </div> </div> </div>
         
         
//  {/* PRODUCT 8 */}
//   <div className="card"> 
//     <img src="https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=900&auto=format&fit=crop&q=60" className="card-img-top product-img" alt="Product 8" />
//      <div className="card-body">
//        <h5 className="card-title"> 
//         <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png" style={{ height: "20px", width: "20px", }} alt="rupee" /> 5,000 </h5>
//          <div className="product-buttons"> <button className="btn btn-primary" onClick={() => handleAddToCart({ id: 8, price: 5000, image: "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=900&auto=format&fit=crop&q=60", }) } > Add to Cart </button>
//           <NavLink to="/Form"> <button className="btn btn-primary" style={{ marginLeft: "10px" }} > Buy Now </button> </NavLink> 
//           </div> </div> </div> </div>
          
//            </> 
//            ); 
//           }; 
//             export default Cards25;




            















































































//             // import React from "react";
// // import { NavLink } from "react-router-dom";

// // const Cards25 = ({ cartItems, setCartItems }) => {

// //   const handleAddToCart = (product) => {
// //     const alreadyAdded = cartItems.find(
// //       (item) => item.id === product.id
// //     );

// //     if (alreadyAdded) {
// //       return;
// //     }

// //     setCartItems((prev) => [
// //       ...prev,
// //       {
// //         ...product,
// //         quantity: 1,
// //       },
// //     ]);
// //   };

// //   return (
// //     <>
// //       <h3
// //         style={{
// //           textAlign: "center",
// //           marginTop: "10px",
// //         }}
// //       >
// //         New Arrivals
// //       </h3>

// //       {/* FIRST ROW */}
// //       <div
// //         className="gp1"
// //         style={{
// //           display: "flex",
// //           justifyContent: "space-around",
// //           marginTop: "10px",
// //         }}
// //       >

// //         {/* PRODUCT 1 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img src="https://images.unsplash.com/photo-1727535726705-b2aa71327c1c?w=900&auto=format&fit=crop&q=60" className="card-img-top"alt="Product 1"style={{height: "400px",objectFit: "cover",}}/>
// //  <div className="card-body">
// // <h5 className="card-title">
// // <img src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"style={{ height: "20px" }}alt="rupee"/>2,000 </h5>
// // <button className="btn btn-primary"onClick={() =>handleAddToCart({ id: 1,price: 2000,image: "https://images.unsplash.com/photo-1727535726705-b2aa71327c1c?w=900&auto=format&fit=crop&q=60", })}>
// //               Add to Cart
// //             </button>

// // <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink>
// //           </div>
// //         </div>


// //         {/* PRODUCT 2 */}
// // <div className="card" style={{ width: "25rem" }}>
// // <img src="https://images.unsplash.com/photo-1768803968271-06b01687c53b?w=900&auto=format&fit=crop&q=60"className="card-img-top"alt="Product 2"style={{ height: "400px",objectFit: "cover",}} />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               4,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 2,
// //                   price: 4000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1768803968271-06b01687c53b?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>
// //             <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink> </div>
// //         </div>


// //         {/* PRODUCT 3 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img
// //             src="https://images.unsplash.com/photo-1745482039058-92017fb981cf?w=900&auto=format&fit=crop&q=60"
// //             className="card-img-top"
// //             alt="Product 3"
// //             style={{
// //               height: "400px",
// //               objectFit: "cover",
// //             }}
// //           />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               10,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 3,
// //                   price: 10000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1745482039058-92017fb981cf?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>

// //  <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink>
// //  </div></div>

// //         {/* PRODUCT 4 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img
// //             src="https://images.unsplash.com/photo-1765229277675-b8466891e689?w=900&auto=format&fit=crop&q=60"
// //             className="card-img-top"
// //             alt="Product 4"
// //             style={{
// //               height: "400px",
// //               objectFit: "cover",
// //             }}
// //           />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               15,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 4,
// //                   price: 15000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1765229277675-b8466891e689?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>

            
// //  <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink>
// // </div>
// //         </div>

// //       </div>


// //       {/* SECOND ROW */}
// //       <div
// //         className="grp9"
// //         style={{
// //           display: "flex",
// //           justifyContent: "space-around",
// //           marginTop: "30px",
// //         }}
// //       >

// //         {/* PRODUCT 5 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img
// //             src="https://images.unsplash.com/photo-1756699066165-dfa46a13288d?w=900&auto=format&fit=crop&q=60"
// //             className="card-img-top"
// //             alt="Product 5"
// //             style={{
// //               height: "400px",
// //               objectFit: "cover",
// //             }}
// //           />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               6,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 5,
// //                   price: 6000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1756699066165-dfa46a13288d?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>

// // <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink>
// //           </div>
// //         </div>


// //         {/* PRODUCT 6 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img
// //             src="https://images.unsplash.com/photo-1721182420935-29bfb69dd26c?w=900&auto=format&fit=crop&q=60"
// //             className="card-img-top"
// //             alt="Product 6"
// //             style={{
// //               height: "400px",
// //               objectFit: "cover",
// //             }}
// //           />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               5,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 6,
// //                   price: 5000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1721182420935-29bfb69dd26c?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>

// //             <NavLink to="/Form"><button
// //               className="btn btn-primary"
// //               style={{ marginLeft: "10px" }}
// //             >
// //               Buy Now
// //             </button></NavLink>
// //           </div>
// //         </div>


// //         {/* PRODUCT 7 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img
// //             src="https://images.unsplash.com/photo-1786053804264-afe55c3ffe47?w=900&auto=format&fit=crop&q=60"
// //             className="card-img-top"
// //             alt="Product 7"
// //             style={{
// //               height: "400px",
// //               objectFit: "cover",
// //             }}
// //           />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               4,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 7,
// //                   price: 4000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1786053804264-afe55c3ffe47?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>

// //             <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink>
// //           </div>
// //         </div>


// //         {/* PRODUCT 8 */}
// //         <div className="card" style={{ width: "25rem" }}>
// //           <img
// //             src="https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=900&auto=format&fit=crop&q=60"
// //             className="card-img-top"
// //             alt="Product 8"
// //             style={{
// //               height: "400px",
// //               objectFit: "cover",
// //             }}
// //           />

// //           <div className="card-body">
// //             <h5 className="card-title">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
// //                 style={{ height: "20px" }}
// //                 alt="rupee"
// //               />
// //               5,000
// //             </h5>

// //             <button
// //               className="btn btn-primary"
// //               onClick={() =>
// //                 handleAddToCart({
// //                   id: 8,
// //                   price: 5000,
// //                   image:
// //                     "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=900&auto=format&fit=crop&q=60",
// //                 })
// //               }
// //             >
// //               Add to Cart
// //             </button>

// //             <NavLink to="/Form"><button className="btn btn-primary"style={{ marginLeft: "10px" }}>Buy Now</button></NavLink>
// //           </div>
// //         </div>

// //       </div>
// //     </>
// //   );
// // };

// // export default Cards25;


import React from "react";
import { useNavigate } from "react-router-dom";

const Cards25 = ({ cartItems = [], setCartItems }) => {
  const navigate = useNavigate();

  // All products
  const products = [
    {
      id: 1,
      name: "Product 1",
      price: 2000,
      image:
        "https://images.unsplash.com/photo-1727535726705-b2aa71327c1c?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      name: "Product 2",
      price: 4000,
      image:
        "https://images.unsplash.com/photo-1768803968271-06b01687c53b?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      name: "Product 3",
      price: 10000,
      image:
        "https://images.unsplash.com/photo-1745482039058-92017fb981cf?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      name: "Product 4",
      price: 15000,
      image:
        "https://images.unsplash.com/photo-1765229277675-b8466891e689?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 5,
      name: "Product 5",
      price: 6000,
      image:
        "https://images.unsplash.com/photo-1756699066165-dfa46a13288d?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 6,
      name: "Product 6",
      price: 5000,
      image:
        "https://images.unsplash.com/photo-1721182420935-29bfb69dd26c?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 7,
      name: "Product 7",
      price: 4000,
      image:
        "https://images.unsplash.com/photo-1786053804264-afe55c3ffe47?w=900&auto=format&fit=crop&q=60",
    },
    {
      id: 8,
      name: "Product 8",
      price: 5000,
      image:
        "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=900&auto=format&fit=crop&q=60",
    },
  ];

  // Add to Cart
  const handleAddToCart = (product) => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/Sign");
      return;
    }

    const alreadyAdded = cartItems.find(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {
      alert("This product is already in your cart.");
      return;
    }

    setCartItems((previous) => [
      ...previous,
      {
        ...product,
        quantity: 1,
      },
    ]);

    alert("Product added to cart.");
  };

  // Buy Now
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
  /* NEW ARRIVALS */
  .gp1,
  .grp9 {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 30px;
    width: 100%;
    max-width: 1550px;
    margin: 25px auto 40px;
    padding: 0 20px;
    box-sizing: border-box;
    align-items: stretch;
  }

  /* PRODUCT CARD */
  .gp1 .card,
  .grp9 .card {
    width: 100% !important;
    min-width: 0;
    border: 1px solid #eee5e5;
    border-radius: 3px;
    background: #fff;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(75, 35, 45, 0.06);
    transition: none !important;
  }

  /* PRODUCT IMAGE */
  .gp1 .product-img,
  .grp9 .product-img {
    display: block;
    width: 100%;
    height: 370px !important;
    object-fit: cover;
    object-position: center;
    transition: none !important;
  }

  /* CARD BODY */
  .gp1 .card-body,
  .grp9 .card-body {
    padding: 21px 16px;
    text-align: center;
    background: #fff;
    box-sizing: border-box;
  }

  /* PRICE */
  .gp1 .card-title,
  .grp9 .card-title {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    color: #7b263a;
    font-size: 20px;
    font-weight: 600;
    margin: 0 0 18px;
  }

  /* RUPEE ICON */
  .gp1 .card-title img,
  .grp9 .card-title img {
    width: 18px !important;
    height: 18px !important;
    object-fit: contain;
  }

  /* BUTTON CONTAINER */
  .gp1 .product-buttons,
  .grp9 .product-buttons {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
  }

  /* BUTTONS */
  .gp1 .product-buttons .btn,
  .grp9 .product-buttons .btn {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 11px 5px;
    margin: 0 !important;
    border: 1px solid #7b263a !important;
    border-radius: 2px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: none !important;
    transition: none !important;
  }

  /* ADD TO CART */
  .gp1 .product-buttons .btn:first-child,
  .grp9 .product-buttons .btn:first-child {
    background: #fff !important;
    color: #7b263a !important;
  }

  /* BUY NOW */
  .gp1 .product-buttons .btn:last-child,
  .grp9 .product-buttons .btn:last-child {
    background: #7b263a !important;
    color: #fff !important;
  }

  /* SECTION HEADING */
  h3 {
    color: #542333;
    font-size: 25px;
    font-weight: 600;
    letter-spacing: 1px;
    margin-bottom: 20px;
  }

  /* TABLET */
  @media (max-width: 992px) {
    .gp1,
    .grp9 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
      padding: 0 20px;
    }

    .gp1 .product-img,
    .grp9 .product-img {
      height: 390px !important;
    }
  }

  /* MOBILE */
  @media (max-width: 576px) {
    .gp1,
    .grp9 {
      grid-template-columns: 1fr;
      gap: 24px;
      padding: 0 15px;
      margin: 20px auto 30px;
    }

    .gp1 .card,
    .grp9 .card {
      width: 100% !important;
      max-width: 440px;
      margin: 0 auto;
    }

    .gp1 .product-img,
    .grp9 .product-img {
      height: 420px !important;
    }

    .gp1 .card-body,
    .grp9 .card-body {
      padding: 19px 16px;
    }

    .gp1 .product-buttons .btn,
    .grp9 .product-buttons .btn {
      font-size: 13px;
    }
  }

  /* SMALL MOBILE */
  @media (max-width: 375px) {
    .gp1,
    .grp9 {
      padding: 0 10px;
      gap: 20px;
    }

    .gp1 .product-img,
    .grp9 .product-img {
      height: 350px !important;
    }

    .gp1 .product-buttons .btn,
    .grp9 .product-buttons .btn {
      font-size: 11px;
      padding: 9px 3px;
    }
  }
`}</style>


      <h3 style={{ textAlign: "center", marginTop: "10px" }}>
        New Arrivals
      </h3>

      {/* FIRST ROW */}
      <div className="gp1">
        {products.slice(0, 4).map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              className="card-img-top product-img"
              alt={product.name}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px", width: "20px" }}
                  alt="rupee"
                />{" "}
                {product.price.toLocaleString("en-IN")}
              </h5>

              <div className="product-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>

                <button
                  className="btn btn-primary"
                  onClick={() => handleBuyNow(product)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SECOND ROW */}
      <div className="grp9">
        {products.slice(4, 8).map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              className="card-img-top product-img"
              alt={product.name}
            />

            <div className="card-body">
              <h5 className="card-title">
                <img
                  src="https://cdn-icons-png.flaticon.com/128/11822/11822840.png"
                  style={{ height: "20px", width: "20px" }}
                  alt="rupee"
                />{" "}
                {product.price.toLocaleString("en-IN")}
              </h5>

              <div className="product-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>

                <button
                  className="btn btn-primary"
                  onClick={() => handleBuyNow(product)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Cards25;
