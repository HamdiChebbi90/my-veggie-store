import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

interface Product {
  id: string;
  // Add other product properties here if known
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {products.map((p: Product) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
