const mongoose = require("mongoose");
// new mongoose.Schema() creates a structure for user data.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  age: { type: Number, required: true, min: 18 },
  mobile: { type: String, required: true, unique: true, match: /^[0-9]{10}$/ },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["customer", "admin"], default: "customer" }

  // timestamps: true automatically creates two fields in MongoDB:
  // "createdAt": "2026-12-05T08:00:00.000Z",
  // "updatedAt": "2026-12-05T08:00:00.000Z"
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
















// mongoose.model() creates a model using your schema.
// "User" is the model name.
// userSchema provides its structure.
// module.exports makes this model available in other backend files.