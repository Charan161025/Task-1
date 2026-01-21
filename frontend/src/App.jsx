import { useEffect, useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState({}); 
  const loadProducts = () => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const order = (id) => {
    fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: id, quantity: 1 })
    })
      .then(res => res.json())
      .then(msg => {
        setMessages(prev => ({ ...prev, [id]: msg }));
        loadProducts();
      });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Mini Grocery</h2>

      {products.map(p => (
        <div key={p.id} style={{ marginBottom: "10px" }}>
          <strong>{p.name}</strong> - ₹{p.price} - Stock: {p.stock}

          <button 
            onClick={() => order(p.id)} 
            style={{ marginLeft: "10px" }}
          >
            Order 1
          </button>

          {messages[p.id] && (
            <span style={{ marginLeft: "10px", color: "green" }}>
              {messages[p.id]}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}