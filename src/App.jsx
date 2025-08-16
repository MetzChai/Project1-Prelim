import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

export default function App() {
  const products = [
    {
      image: "/cookie-bb.jpg",
      name: "Cookie BB",
      price: "$2,710.00",
      description:
        "The Cookie BB is crafted from the House’s iconic Monogram coated canvas trimmed with contrasting leather in a directional moon profile.",
    },
    {
      image: "/neonoe-bb.jpg",
      name: "NéoNoé BB",
      price: "$2,798.00",
      description:
        "Part of the Dream collection, this chic edition of the NéoNoé BB feels beautifully fresh for the season.",
    },
    {
      image: "/odyssee-mm.jpg",
      name: "Odyssee MM",
      price: "$4,550.00",
      description:
        "A cool take on archival Louis Vuitton designs, this Odyssee MM is ideal for active lifestyles with its casual attitude.",
    },
    {
      image: "/express-pm.jpg",
      name: "Express PM",
      price: "$4,200.00",
      description:
        "The Express PM is the perfect city handbag, taking cues from the original Keepall design.",
    },
    {
      image: "/speedy-soft-30-lucky.jpg",
      name: "Speedy Soft 30 Lucky",
      price: "$3,988.32",
      description:
        "The iconic Speedy Soft 30 Lucky is reinvented with jewel-like embellishments and pastel lining.",
    },
    {
      image: "/bella.jpg",
      name: "Bella",
      price: "$3,400.00",
      description:
        "The Bella handbag is updated with a watercolor effect, crafted from Mahina leather patterned with Monogram perforations.",
    },
  ];

  return (
    <>
      <div className="app-container">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </>
  );
}
