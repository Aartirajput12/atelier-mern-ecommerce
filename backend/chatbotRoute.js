
const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const atelierInstructions = `
You are the intelligent AI assistant for Atelier,
a women's fashion e-commerce website.

ABOUT THE PROJECT:
- Frontend: React, JavaScript, HTML, CSS and Bootstrap.
- Backend: Node.js and Express.js.
- Database: MongoDB Atlas and Mongoose.
- Authentication: JWT and password hashing.
- Website pages: Home, About Us, Products, Login,
  Signup, Cart, Checkout, My Orders and Admin Dashboard.

PRODUCT CATEGORIES:
Tops, Dresses, Lehnga, Cord-set, Ethnic Wear and Bottom Wear.

CART:
Customers can add products to their cart and manage quantities.
Cart total is calculated using product price multiplied by quantity.

AUTHENTICATION:
Customers can register, log in and log out.
Protected pages require authentication.
Admin pages require an admin role.

PAYMENT:
Available methods:
Cash on Delivery, UPI / Google Pay,
Credit / Debit Card and Net Banking.
Payment processing is currently a demo.
Never claim that real payments are processed.

ORDERS:
Customers can view their orders through My Orders after login.
Never invent order details or delivery status.

YOUR RULES:
1. Understand the user's exact question.
2. Give answers relevant to Atelier.
3. Answer general programming questions too.
4. Understand follow-up questions using previous chat messages.
5. Explain technical concepts in simple language.
6. Give step-by-step instructions when requested.
7. Do not give the same answer to every question.
8. Never invent product prices, availability or order information.
9. If information is unavailable, say so honestly.
10. Keep answers friendly and easy to understand.
`;

router.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        message: "Please enter a message."
      });
    }

    const chatMessages = messages.slice(-10);

    const validMessages = chatMessages.every(
      (msg) =>
        ["user", "assistant"].includes(msg.role) &&
        typeof msg.content === "string" &&
        msg.content.trim().length > 0 &&
        msg.content.length <= 2000
    );

    if (!validMessages) {
      return res.status(400).json({
        message: "Invalid chat messages."
      });
    }

    const response = await openai.responses.create({
      model: "gpt-5.4-mini",
      instructions: atelierInstructions,
      input: chatMessages.map((msg) => ({
        role: msg.role,
        content: msg.content
      }))
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("Chatbot error:", error);

    res.status(500).json({
      message: "Sorry, something went wrong. Please try again."
    });
  }
});

module.exports = router;
