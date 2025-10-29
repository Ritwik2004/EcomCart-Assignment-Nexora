import { Products } from "../models/product.model.js";

// 📦 GET /api/products — fetch all products (auto-seed if empty)
export const getProducts = async (req, res) => {
  try {
    let products = await Products.find();

    // If DB is empty, auto-insert 5–10 mock items
    if (products.length === 0) {
      const mockData = [
        {
          Name: "Wireless Earbuds",
          price: 1999,
          Image: "https://picsum.photos/seed/earbuds/200",
        },
        {
          Name: "Smart Watch",
          price: 2999,
          Image: "https://picsum.photos/seed/watch/200",
        },
        {
          Name: "Gaming Mouse",
          price: 1299,
          Image: "https://picsum.photos/seed/mouse/200",
        },
        {
          Name: "Mechanical Keyboard",
          price: 3499,
          Image: "https://picsum.photos/seed/keyboard/200",
        },
        {
          Name: "Bluetooth Speaker",
          price: 1599,
          Image: "https://picsum.photos/seed/speaker/200",
        },
        {
          Name: "Portable Powerbank",
          price: 1199,
          Image: "https://picsum.photos/seed/powerbank/200",
        },
      ];

      products = await Products.insertMany(mockData);
      console.log("🪄 Mock products seeded successfully!");
    }

    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Server error while fetching products." });
  }
};
