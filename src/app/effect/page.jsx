"use client";

import React, { useEffect, useState } from "react";

export default function Page() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState([]);
  const limit = 12;

  useEffect(() => {
    async function fetchProducts() {
      const skip = (page - 1) * limit;
      const res = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );
      const data = await res.json();
      setProducts(data.products);
    }
    fetchProducts();
  }, [page]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  const [view, setView] = useState("products"); // "products" | "cart"

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between justify-center items-center">
        <h1
          className="text-2xl font-bold text-gray-800 cursor-pointer  "
          onClick={() => setView("products")}
        >
          E-Commerce
        </h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => setView("cart")}
        >
          Cart ({cart.reduce((a, b) => a + b.qty, 0)})
        </button>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        {view === "products" ? (
          <>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white shadow rounded p-4 flex flex-col"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-40 object-cover rounded mb-4"
                  />
                  <h3 className="text-lg font-medium text-gray-800">
                    {product.title}
                  </h3>
                  <p className="text-gray-500 text-sm truncate">
                    {product.description}
                  </p>
                  <p className="text-blue-600 font-bold mt-2">
                    ${product.price}
                  </p>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
            {/* Pagination */}
            <div className="flex justify-center mt-8 space-x-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
              >
                Prev
              </button>
              <span className="px-3 py-1">Page {page}</span>
              <button
                onClick={() => setPage(page + 1)}
                className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 flex-end">Cart</h2>
            {cart.length === 0 ? (
              <p className="text-gray-600">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center bg-white shadow p-4 rounded"
                  >
                    <div>
                      <h3 className="font-medium">{item.title}</h3>
                      <p className="text-sm text-gray-500">
                        {item.qty} × ${item.price}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div className="text-right font-bold text-lg mt-4">
                  Total: ${total}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
