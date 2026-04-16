const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Chim Vẹt Xanh",
    category: "Vẹt",
    price: 850000,
    stock: 12,
    description: "Chim vẹt khỏe mạnh, thông minh, dễ huấn luyện.",
    image_url: "https://images.unsplash.com/photo-1519160558534-57926d98ad09?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Chim Chào Mào",
    category: "Chào Mào",
    price: 620000,
    stock: 8,
    description: "Chào mào thuần chủng, giọng hót hay, thân thiện.",
    image_url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Chim Hoàng Yến",
    category: "Hoàng Yến",
    price: 750000,
    stock: 10,
    description: "Màu sắc vàng rực rỡ, dễ chăm sóc.",
    image_url: "https://images.unsplash.com/photo-1548207867-8a58c3ee7a46?auto=format&fit=crop&w=800&q=80"
  }
];

const orders = [];
let nextOrderId = 1;

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);
  if (!product) return res.status(404).json({ error: "Sản phẩm không tồn tại" });
  res.json(product);
});

app.post("/api/orders", (req, res) => {
  const { customer, items } = req.body;
  if (!customer || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Dữ liệu đơn hàng không hợp lệ" });
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: nextOrderId++,
    customer,
    items,
    total_price: totalPrice,
    status: "pending",
    created_at: new Date().toISOString()
  };

  orders.push(order);
  res.status(201).json(order);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API server is running on http://localhost:${PORT}`);
});
