import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function NewArrivals() {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    const res = await fetch("https://dummyjson.com/products?limit=4");
    const data = await res.json();

    setProducts(data.products);
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="my-8">
      <h1 className="text-center font-bold text-4xl">New Arrivals</h1>
      <div className="flex gap-10 px-24 justify-center">
        {products.map((product) => {
          return (
            <Link to={`/product/${product.id}`}>
              <img src={product.thumbnail} alt={product.title} />
              <p>{product.title}</p>
              <p>{product.rating} / 5</p>
              <p>${product.price}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default NewArrivals;
