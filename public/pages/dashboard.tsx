import { useState } from "react";

export default function Dashboard() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const addProduct = async () => {
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, image, price, quantity }),
    });
    alert("Product added!");
    setName(""); setImage(""); setPrice(""); setQuantity("");
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="border p-1 m-1" />
      <input placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} className="border p-1 m-1" />
      <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} className="border p-1 m-1" />
      <input placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} className="border p-1 m-1" />
      <button onClick={addProduct} className="bg-green-500 text-white px-4 py-1 rounded">Add Product</button>
    </div>
  );
}
