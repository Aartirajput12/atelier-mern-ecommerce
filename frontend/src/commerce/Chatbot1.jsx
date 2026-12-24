
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Chatbot.css";

function Chatbot1() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! Welcome to Atelier! 👋 I'm your shopping assistant. Ask me about collections, dresses, signup, login, logout, orders or payments."
    }
  ]);

  // CHATBOT ANSWERS
  const getBotResponse = (question) => {
    const text = question.toLowerCase().trim();

    // SIGNUP AND LOGIN DIFFERENCE
    if (
      (text.includes("difference") || text.includes("different")) &&
      (text.includes("login") || text.includes("signin") ||
       text.includes("sign in") || text.includes("signup") ||
       text.includes("sign up"))
    ) {
      return {
        reply:
          "Signup and Login are two different processes. ❤️\n\n1. Signup: If you are a new customer, create an account by entering your details on the Signup page.\n\n2. Login: If you already have an account, enter your registered email and password on the Login page.\n\nAfter logging in, you can shop, add products to your cart and place orders.",
        path: null
      };
    }

    // SIGNUP
    if (
      text.includes("signup") ||
      text.includes("sign up") ||
      text.includes("register") ||
      text.includes("create account") ||
      text.includes("new account") ||
      text.includes("how can i sign")
    ) {
      return {
        reply:
          "Welcome to Atelier! ❤️\n\nTo Signup:\n\n1. Open the Signup page.\n2. Enter your name, email and password.\n3. Fill in the required details.\n4. Submit the form to create your account.\n\nAfter successful registration, you can log in using your registered credentials.\n\nI'm opening the Signup page for you!",
        path: "/Sign"
      };
    }

    // LOGOUT
    if (
      text.includes("logout") ||
      text.includes("log out") ||
      text.includes("sign out") ||
      text.includes("signout") ||
      text.includes("how do i leave my account") ||
      text.includes("how can i leave my account")
    ) {
      return {
        reply:
          "To Logout from your Atelier account:\n\n1. Open your account or navigation menu.\n2. Click the Logout button.\n3. Your login session will end.\n4. You will be able to see the Login option again.\n\nRemember to logout when using a shared device. 😊",
        path: null
      };
    }

    // LOGIN / SIGN IN
    if (
      text.includes("login") ||
      text.includes("log in") ||
      text.includes("signin") ||
      text.includes("sign in") ||
      text.includes("already have an account") ||
      text.includes("how to login") ||
      text.includes("how can i login")
    ) {
      return {
        reply:
          "Welcome back to Atelier! ❤️\n\nTo Login:\n\n1. Open the Login page.\n2. Enter your registered email address.\n3. Enter your password.\n4. Click the Login button.\n\nAfter successful login, you can access your account, add products to your cart and place orders.\n\nI'm opening the Login page for you!",
        path: "/Log"
      };
    }

    // WINTER COLLECTION
    if (
      text.includes("winter") ||
      text.includes("winter collection") ||
      text.includes("winter clothes")
    ) {
      return {
        reply:
          "Welcome to Atelier Winter Collection! ❄️\n\nExplore our winter fashion collection for women. You can view product images and prices, choose your favourite styles, add products to your cart and purchase them.",
        path: "/WinterCollection"
      };
    }

    // SHORT DRESSES
    if (
      text.includes("short dress") ||
      text.includes("short dresses")
    ) {
      return {
        reply:
          "Welcome to Atelier Short Dresses! ❤️\n\nExplore our stylish short dresses and discover beautiful looks for different occasions. You can view product images, check prices, add your favourite dresses to your cart or use Buy Now.",
        path: "/Product4"
      };
    }

    // GENERAL DRESSES
    if (
      text.includes("dress") ||
      text.includes("dresses")
    ) {
      return {
        reply:
          "Welcome to Atelier Dresses! ❤️\n\nExplore our women's dress collection. Browse the available styles, check product prices, add your favourite dresses to your cart and purchase them easily.",
        path: "/Product2"
      };
    }

    // TOPS
    if (text.includes("tops") || text.includes("top")) {
      return {
        reply: "Explore our stylish Tops collection at Atelier!",
        path: "/Product1"
      };
    }

    // LEHENGA
    if (
      text.includes("lehenga") ||
      text.includes("lehnga")
    ) {
      return {
        reply: "Explore our beautiful Lehenga collection at Atelier!",
        path: "/Product3"
      };
    }

    // CORD SET
    if (
      text.includes("cord set") ||
      text.includes("cordset")
    ) {
      return {
        reply: "Explore our Cord Set collection at Atelier!",
        path: "/Product55"
      };
    }

    // ETHNIC WEAR
    if (text.includes("ethnic")) {
      return {
        reply: "Explore our Ethnic Wear collection at Atelier!",
        path: "/Product6"
      };
    }

    // BOTTOM WEAR
    if (
      text.includes("bottom wear") ||
      text.includes("bottom")
    ) {
      return {
        reply: "Explore our Bottom Wear collection at Atelier!",
        path: "/Product7"
      };
    }

    // CART
    if (
      text.includes("cart") ||
      text.includes("shopping bag")
    ) {
      return {
        reply:
          "To add a product to your cart:\n\n1. Open your favourite product collection.\n2. Click Add to Cart.\n3. Your selected product will be added to your shopping cart.\n4. Open the cart to review your products and quantities.\n\nYou can continue to checkout when you are ready!",
        path: "/Addcart"
      };
    }

    // BUY NOW AND CHECKOUT
    if (
      text.includes("buy now") ||
      text.includes("checkout") ||
      text.includes("place order") ||
      text.includes("purchase")
    ) {
      return {
        reply:
          "To place an order:\n\n1. Select your favourite product.\n2. Click Buy Now or add it to your cart.\n3. Enter your delivery details in the form.\n4. Continue to the payment page.\n5. Select your payment method and complete the order.",
        path: null
      };
    }

    // PAYMENT
    if (
      text.includes("payment") ||
      text.includes("pay") ||
      text.includes("upi") ||
      text.includes("cash on delivery") ||
      text.includes("cod")
    ) {
      return {
        reply:
          "Atelier provides the following payment options in its checkout flow:\n\n1. Cash on Delivery\n2. UPI / Google Pay\n3. Credit / Debit Card\n4. Net Banking\n\nYou can select your preferred payment option on the payment page.",
        path: null
      };
    }

    // MY ORDERS
    if (
      text.includes("my orders") ||
      text.includes("my order") ||
      text.includes("order status") ||
      text.includes("track order") ||
      text.includes("order history") ||
      text.includes("where is my order")
    ) {
      return {
        reply:
          "You can check your previous orders on the My Orders page.\n\n1. Login to your Atelier account.\n2. Open My Orders.\n3. View your available order details.\n\nI'm taking you to My Orders!",
        path: "/MyOrders"
      };
    }

    // DELIVERY
    if (
      text.includes("delivery") ||
      text.includes("shipping") ||
      text.includes("deliver")
    ) {
      return {
        reply:
          "Delivery information depends on your order and the details provided during checkout. Please check your order details for the latest available information.",
        path: null
      };
    }

    // ADMIN
    if (
      text.includes("admin") ||
      text.includes("dashboard")
    ) {
      return {
        reply:
          "The Admin Dashboard is available only to authorised admin accounts. Please login with your admin account to access it.",
        path: "/AdminDashboard"
      };
    }

    // GREETING
    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey")
    ) {
      return {
        reply:
          "Hello! 😊 Welcome to Atelier. I can help you explore collections, dresses, signup, login, logout, payments and orders. What would you like to know?",
        path: null
      };
    }

    // THANK YOU
    if (
      text.includes("thank") ||
      text.includes("thanks")
    ) {
      return {
        reply:
          "You're most welcome! ❤️ Thank you for choosing Atelier. Happy shopping!",
        path: null
      };
    }

    // DEFAULT ANSWER
    return {
      reply:
        "I'm happy to help! 😊 You can ask me about:\n\n• Winter Collection\n• Short Dresses\n• Tops and Ethnic Wear\n• Signup and Login\n• How to Logout\n• Add to Cart\n• Payments\n• My Orders\n\nWhat would you like to explore?",
      path: null
    };
  };

  // SEND MESSAGE
  const sendMessage = () => {
    if (!message.trim()) return;

    const userText = message.trim();

    const result = getBotResponse(userText);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: userText
      },
      {
        role: "assistant",
        content: result.reply
      }
    ]);

    setMessage("");

    // NAVIGATE TO REQUESTED PAGE
    if (result.path) {
      navigate(result.path);
    }
  };

  return (
    <div className="chatbot-container">

      {/* CHAT ICON */}
      <button
        className="chatbot-icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Atelier support chat"
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="chatbot-window">

          {/* HEADER */}
          <div className="chatbot-header">
            <div>
              <h3>Atelier Support</h3>
              <span>Shopping Assistant</span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* MESSAGES */}
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.role}`}
              >
                {msg.content}
              </div>
            ))}
          </div>

          {/* INPUT */}
          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Ask about Atelier..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />

            <button
              onClick={sendMessage}
              disabled={!message.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Chatbot1;
