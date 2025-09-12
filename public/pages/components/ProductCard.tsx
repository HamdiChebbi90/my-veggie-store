import { useState } from "react";
import Modal from "react-modal";

export default function ProductCard({ product }: { product: any }) {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [qty, setQty] = useState(1);
  

  const buy = async () => {
    await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: "user@example.com", products: [{ ...product, quantity: qty }] }),
    });
    setIsOpen(false);
    alert("Order sent!");
  };

  return (
    <div className="border p-4 rounded">
      {/* i want the size of image to 30/30 */}
      <img src={product.image} className="w-8 h-8 object-cover" />

      <h2 className="font-bold">{product.name}</h2>
      <p>${product.price}</p>
      <p>{product.description}</p>
      <p>Qty: {product.quantity}</p>
      <button onClick={() => setIsOpen(true)} className="!bg-green-500  text-white px-4 py-1 rounded mt-2">Command</button>

      <Modal isOpen={modalIsOpen} onRequestClose={() => setIsOpen(false)} contentLabel="Order Modal"  >
        <h2>{product.name}</h2>
        <p>Price: ${product.price}</p>
        <p>Available: {product.quantity}</p>
        <div className="flex gap-2 items-center">
          <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>
        <button onClick={buy} className="bg-blue-500 text-white px-4 py-1 mt-2 rounded">Buy</button>
      </Modal>
    </div>
  );
}
