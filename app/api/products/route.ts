import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    { id: "1", name: "Tomato", price: 2.5, description: "Fresh red tomatoes", quantity: 10, image: "/images/tomato.jpg" },
    { id: "2", name: "Cucumber", price: 1.8, description: "Crisp green cucumbers", quantity: 5, image: "/images/cucumber.jpg" },
    { id: "3", name: "Carrot", price: 1.2, description: "Sweet orange carrots", quantity: 8, image: "/images/carrot.jpg" },
  ];

  return NextResponse.json(products);
}
