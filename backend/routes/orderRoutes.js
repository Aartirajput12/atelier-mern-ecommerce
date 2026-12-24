const express = require("express");
const Order = require("../models/Order");
const { protect, adminOnly } = require("../middleware/auth");
const router = express.Router();

const allowedPaymentMethods = ["Cash on Delivery", "UPI / Google Pay", "Credit / Debit Card", "Net Banking"];

router.post("/", protect, async (req, res) => {
  try {
    const { items, paymentMethod, customerDetails } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: "Your cart is empty." });
    if (!allowedPaymentMethods.includes(paymentMethod)) return res.status(400).json({ message: "Choose a valid payment method." });
    const details = customerDetails || {};
    if (!/^\S+@\S+\.\S+$/.test(String(details.email || "")) || !/^[0-9]{10}$/.test(String(details.mobile || "")) || !String(details.address || "").trim() || !String(details.state || "").trim()) {
      return res.status(400).json({ message: "Please provide valid delivery details." });
    }

    const safeItems = items.map((item) => ({
      productId: String(item.id ?? item.productId ?? "").slice(0, 80),
      name: String(item.name || item.title || `Product ${item.id ?? ""}`).slice(0, 120),
      image: String(item.image || "").slice(0, 1000),
      price: Number(item.price),
      quantity: Number(item.quantity || 1)
    }));
    if (safeItems.some((item) => !item.productId || !Number.isFinite(item.price) || item.price < 0 || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 50)) {
      return res.status(400).json({ message: "One or more cart items are invalid." });
    }

    // This demo catalogue is static in the frontend. For production, prices must be
    // looked up from a server-side Product collection rather than trusted from the browser.
    const totalPrice = safeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({
      orderId: `AT${Date.now()}${Math.floor(Math.random() * 900 + 100)}`,
      user: req.user._id,
      items: safeItems,
      totalPrice,
      paymentMethod,
      paymentStatus: paymentMethod === "Cash on Delivery" ? "Not applicable" : "Pending",
      customerDetails: {
        email: String(details.email).trim(), mobile: String(details.mobile).trim(),
        address: String(details.address).trim(), state: String(details.state).trim()
      }
    });
    return res.status(201).json({ message: "Order placed successfully.", order });
  } catch (error) {
    console.error("Create order error:", error.message);
    return res.status(500).json({ message: "Could not place your order. Please try again." });
  }
});

router.get("/my", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Could not load your orders." });
  }
});

router.get("/admin/overview", protect, adminOnly, async (req, res) => {
  try {
    const User = require("../models/User");
    const [totalOrders, totalCustomers, revenueResult, recentOrders, statusCounts] = await Promise.all([
      Order.countDocuments(),
      User.countDocuments({ role: "customer" }),
      Order.aggregate([{ $match: { status: { $ne: "Cancelled" } } }, { $group: { _id: null, total: { $sum: "$totalPrice" } } }]),
      Order.find().populate("user", "name mobile").sort({ createdAt: -1 }).limit(8),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }])
    ]);
    res.json({ totalOrders, totalCustomers, revenue: revenueResult[0]?.total || 0, recentOrders, statusCounts });
  } catch (error) {
    res.status(500).json({ message: "Could not load dashboard overview." });
  }
});

router.get("/admin/all", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name mobile").sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Could not load orders." });
  }
});

router.patch("/admin/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const allowedStatuses = ["Placed", "Processing", "Shipped", "Delivered", "Cancelled"];
    if (!allowedStatuses.includes(req.body.status)) return res.status(400).json({ message: "Invalid order status." });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate("user", "name mobile");
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json({ message: "Order status updated.", order });
  } catch (error) {
    res.status(500).json({ message: "Could not update order status." });
  }
});

router.get("/admin/customers", protect, adminOnly, async (req, res) => {
  try {
    const User = require("../models/User");
    const customers = await User.find({ role: "customer" }).select("name mobile createdAt").sort({ createdAt: -1 });
    res.json({ customers });
  } catch (error) {
    res.status(500).json({ message: "Could not load customers." });
  }
});

module.exports = router;
