// // 
// const express = require("express");                                    //Creates our backend server and APIs.
// const mongoose = require("mongoose");                                  //Connects Node.js with MongoDB.
// const cors = require("cors");         //Cross-Origin Resource Sharing.Allows React frontend to communicate with the backend
// require("dotenv").config();                                             //Reads environment variables from the .env file.

// const authRoutes = require("./routes/authRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Authentication routes
// app.use("/api/auth", authRoutes);

// // Connect MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB connected successfully");

//     app.listen(process.env.PORT || 8000, () => {
//       console.log("Server running on port 8000");
//     });
//   })
//   .catch((error) => {
//     console.log("MongoDB connection error:", error);
//   });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

// Import route files
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication APIs
app.use("/api/auth", authRoutes);

// Order APIs
app.use("/api/orders", orderRoutes);

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 8000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });
