import { Cart } from "../models/cartItems.model.js";
import { Products } from "../models/product.model.js";
import mongoose from "mongoose";

// 🧺 Get all cart items of the current user
export const getCart = async (req, res) => {
  console.log("comming to get cart 1")
  try {
    const userId = req.user._id;

    const cart = await Cart.findOne({ savedBy: userId }).populate("products");

    if (!cart || cart.products.length === 0) {
      return res.json({ cart: [], total: 0 });
    }

    const total = cart.products.reduce((sum, item) => sum + item.price, 0);

    res.json({ cart: cart.products, total });
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ message: "Server error while fetching cart." });
  }
};

// ➕ Add product to cart
export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;

    // Check if product exists
    const product = await Products.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Find existing cart for the user
    let cart = await Cart.findOne({ savedBy: userId });

    if (!cart) {
      // Create new cart if not exists
      cart = new Cart({
        savedBy: userId,
        products: [productId],
      });
    } else {
      // Avoid duplicate adds
      const alreadyAdded = cart.products.some(
        (p) => p.toString() === productId
      );
      if (!alreadyAdded) cart.products.push(productId);
    }

    await cart.save();
    const populatedCart = await cart.populate("products");

    res.json({ message: "Added to cart", cart: populatedCart.products });
  } catch (err) {
    console.error("Error adding to cart:", err);
    res.status(500).json({ message: "Server error while adding to cart." });
  }
};

// ❌ Remove product from cart
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const productId = req.params.id;

    const cart = await Cart.findOne({ savedBy: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.products = cart.products.filter(
      (p) => p.toString() !== productId
    );

    await cart.save();
    const populatedCart = await cart.populate("products");

    const total = populatedCart.products.reduce(
      (sum, item) => sum + item.price,
      0
    );

    res.json({ message: "Item removed", cart: populatedCart.products, total });
  } catch (err) {
    console.error("Error removing from cart:", err);
    res.status(500).json({ message: "Server error while removing item." });
  }
};

// 💳 Checkout (Mock)
export const checkout = async (req, res) => {
  try {
    const userId = req.user._id;
    const cart = await Cart.findOne({ savedBy: userId }).populate("products");

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const total = cart.products.reduce((sum, item) => sum + item.price, 0);
    const timestamp = new Date().toLocaleString();

    // Clear cart after checkout
    cart.products = [];
    await cart.save();

    res.json({
      message: "Checkout successful",
      receipt: { total, timestamp },
    });
  } catch (err) {
    console.error("Error during checkout:", err);
    res.status(500).json({ message: "Server error during checkout." });
  }
};
