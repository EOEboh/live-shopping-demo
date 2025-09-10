"use client";

import { useState, useEffect } from "react";

const products = [
  { id: 1, name: "Handmade Bag", price: "$30" },
  { id: 2, name: "Vintage Jacket", price: "$75" },
  { id: 3, name: "Eco T-Shirt", price: "$20" },
];

export default function LiveShoppingPage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  // Simulate incoming chat messages every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsgs = [
        "🔥 Someone liked the product!",
        "💬 Wow, that jacket looks amazing!",
        "🛒 Just bought the T-Shirt!",
      ];
      const msg = randomMsgs[Math.floor(Math.random() * randomMsgs.length)];
      setMessages((m) => [...m, msg]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (id: number) => {
    setCart((c) => [...c, id]);
  };

  return (
    <div className="grid grid-cols-12 h-screen gap-4 p-4 bg-gray-100">
      {/* Video Section */}
      <div className="col-span-7 bg-black rounded-2xl flex items-center justify-center">
        <video
          className="rounded-2xl w-full h-full object-cover"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          controls
          autoPlay
        />
      </div>

      {/* Chat Section */}
      <div className="col-span-3 bg-white rounded-2xl p-4 flex flex-col">
        <h2 className="font-semibold mb-2">Live Chat</h2>
        <div className="flex-1 overflow-y-auto space-y-2">
          {messages.map((msg, i) => (
            <div key={i} className="bg-gray-200 p-2 rounded text-sm">
              {msg}
            </div>
          ))}
        </div>
        <input
          className="border rounded p-2 mt-2 text-sm"
          placeholder="Type a message..."
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget.value.trim()) {
              setMessages((m) => [...m, e.currentTarget.value]);
              e.currentTarget.value = "";
            }
          }}
        />
      </div>

      {/* Product Section */}
      <div className="col-span-2 bg-white rounded-2xl p-4 flex flex-col">
        <h2 className="font-semibold mb-2">Products</h2>
        <div className="space-y-4 flex-1 overflow-y-auto">
          {products.map((p) => (
            <div
              key={p.id}
              className="border rounded p-3 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-xs text-gray-500">{p.price}</p>
              </div>
              <button
                className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600"
                onClick={() => addToCart(p.id)}
              >
                Add
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm">
          <strong>Cart:</strong> {cart.length} item(s)
        </div>
      </div>
    </div>
  );
}
