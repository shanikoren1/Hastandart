"use client";

import { useState, useEffect } from "react";

type Product = {
  name: string;
  price: string;
  description: string;
  image: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (loggedIn) {
      fetch("/api/get-products")
        .then((r) => r.json())
        .then((data) => setProducts(data));
    }
  }, [loggedIn]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === "hastandart2024") {
      setLoggedIn(true);
    } else {
      alert("סיסמה שגויה");
    }
  }

  function updatePrice(index: number, newPrice: string) {
    const updated = [...products];
    updated[index] = { ...updated[index], price: newPrice };
    setProducts(updated);
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/save-prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products }),
      });
      if (res.ok) {
        setMessage("המחירים עודכנו! האתר יתרענן תוך דקה-שתיים.");
      } else {
        setMessage("שגיאה בשמירה, נסי שוב.");
      }
    } catch {
      setMessage("שגיאה בחיבור.");
    }
    setSaving(false);
  }

  if (!loggedIn) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#FAF8F5] flex items-center justify-center"
      >
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-sm flex flex-col gap-4"
        >
          <h1 className="text-2xl font-bold text-[#4B3A3A] text-center">
            פאנל ניהול
          </h1>
          <input
            type="password"
            placeholder="סיסמה"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#E8E2DC] rounded-xl px-4 py-3 text-[#4B3A3A] focus:outline-none focus:ring-2 focus:ring-[#C9A882]"
          />
          <button
            type="submit"
            className="bg-[#4B3A3A] text-white rounded-xl py-3 font-semibold hover:bg-[#3A2B2B] transition"
          >
            כניסה
          </button>
        </form>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF8F5] py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-[#4B3A3A] mb-8 text-center">
          עריכת מחירים
        </h1>

        <div className="flex flex-col gap-4">
          {products.map((product, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow p-5 flex items-center gap-4"
            >
              <div className="flex-1">
                <p className="font-semibold text-[#4B3A3A]">{product.name}</p>
              </div>
              <input
                type="text"
                value={product.price}
                onChange={(e) => updatePrice(i, e.target.value)}
                className="border border-[#E8E2DC] rounded-xl px-3 py-2 w-40 text-[#4B3A3A] focus:outline-none focus:ring-2 focus:ring-[#C9A882] text-center"
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="mt-8 w-full bg-[#4B3A3A] text-white rounded-xl py-4 font-bold text-lg hover:bg-[#3A2B2B] transition disabled:opacity-50"
        >
          {saving ? "שומר..." : "שמור שינויים"}
        </button>

        {message && (
          <p className="mt-4 text-center text-[#4B3A3A] font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
