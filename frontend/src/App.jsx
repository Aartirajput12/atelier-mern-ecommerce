import "./App.css";
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Nav5 from "./commerce/Nav5";
import UI from "./commerce/UI";
import Cards5 from "./commerce/Cards5";
import Img from "./commerce/Img";
import Product1 from "./commerce/Product1";
import Product2 from "./commerce/Product2";
import Product3 from "./commerce/Product3";
import Product4 from "./commerce/Product4";
import Product55 from "./commerce/Product55";
import Product6 from "./commerce/Product6";
import Product7 from "./commerce/Product7";
import Sign from "./commerce/Sign";
import Log from "./commerce/Log";
import Cards25 from "./commerce/Cards25";
import Addcart from "./commerce/Addcart";
import Form from "./commerce/Form";
import Success from "./commerce/Success";
import Footer from "./commerce/Footer";
import Pay from "./commerce/Pay";
import MyOrders from "./commerce/MyOrders";
import AdminDashboard from "./commerce/AdminDashboard";
import Chatbot1 from "./commerce/Chatbot1";
import WinterBanner from "./commerce/WinterBanner";
import WinterCollection from "./commerce/WinterCollection";

function RequireAuth({ children }) {
  return localStorage.getItem("authToken") ? children : <Navigate to="/Log" replace />;
}

function RequireAdmin({ children }) {
  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
  if (!localStorage.getItem("authToken")) return <Navigate to="/Log" replace />;
  return user?.role === "admin" ? children : <Navigate to="/" replace />;
}

function App() {
 const [cartItems, setCartItems] = useState([]);
  return (
    <>
          <Nav5 count={cartItems.reduce((sum, item) => sum + Number(item.quantity || 1), 0)} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <UI />
              <Img />
  
              {/* <Cards5/> */}
              <Cards25 
           cartItems={cartItems}
           setCartItems={setCartItems} />
     <WinterBanner />
<Footer/>
            </>
          }
        />

        <Route path="/Product1" element={<Product1 cartItems={cartItems} setCartItems={setCartItems} />} />
        <Route path="/Product2" element={<Product2    cartItems={cartItems}setCartItems={setCartItems}/>} />
        <Route path="/Product3" element={<Product3    cartItems={cartItems}setCartItems={setCartItems}/>} />
        <Route path="/Product4" element={<Product4    cartItems={cartItems}setCartItems={setCartItems} />} />
        <Route path="/Product55" element={<Product55   cartItems={cartItems}setCartItems={setCartItems} />} />
        <Route path="/Product6" element={<Product6    cartItems={cartItems}setCartItems={setCartItems} />} />
        <Route path="/Product7" element={<Product7    cartItems={cartItems}setCartItems={setCartItems}/>} />   
        <Route path="/WinterCollection" element={<WinterCollection cartItems={cartItems}setCartItems={setCartItems} /> }/>
        <Route path="/Addcart" element={<Addcart     cartItems={cartItems} setCartItems={setCartItems}/>} />
        <Route path="/Sign" element={<Sign />} />
        <Route path="/Log" element={<Log />} />
        <Route path="/Form" element={<RequireAuth><Form cartItems={cartItems} /></RequireAuth>} />
        <Route path="/Success" element={<Success/>} />
        <Route path="/Pay"element={<RequireAuth><Pay cartItems={cartItems} setCartItems={setCartItems} /></RequireAuth> }/>
        <Route path="/MyOrders" element={<RequireAuth><MyOrders /></RequireAuth>} />
        <Route path="/AdminDashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
 </Routes>
          <Chatbot1 />
    </>
  );
}

export default App;