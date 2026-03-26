"use client";

import { MessageCircle, Mail } from "lucide-react";
import productsData from "@/data/products.json";

type Product = {
  name: string;
  price: string;
  description: string;
  image: string;
};

function ProductCard({ product }: { product: Product }) {
  const whatsappMsg = encodeURIComponent(
    `היי, אני מעוניין/ת להזמין: ${product.name} (${product.price})`
  );
  const emailSubject = encodeURIComponent(`הזמנה: ${product.name}`);
  const emailBody = encodeURIComponent(
    `שלום,\n\nאני מעוניין/ת להזמין:\n${product.name} — ${product.price}\n\nאנא צרו איתי קשר.\n\nתודה`
  );

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-brand hover:shadow-brand-hover transition-all duration-500 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-56 bg-[#F0EBE4]">
        <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://placehold.co/400x320/F0EBE4/7A6B6B?text=+`;
            }}
          />
        {/* Color treatment overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#4B3A3A]/20 to-transparent mix-blend-multiply" />

        {/* Price badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#4B3A3A] font-bold text-sm px-3 py-1.5 rounded-full shadow-sm">
          {product.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading font-bold text-lg text-[#4B3A3A] mb-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-[#7A6B6B] text-sm leading-relaxed flex-1 mb-5">
          {product.description}
        </p>

        {/* CTAs */}
        <div className="flex gap-2">
          <a
            href={`https://wa.me/972545212666?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#4B3A3A] hover:bg-[#3A2B2B] active:bg-[#2E2020] text-white text-sm font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B3A3A] focus-visible:ring-offset-2"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
          <a
            href={`mailto:hastandart1@gmail.com?subject=${emailSubject}&body=${emailBody}`}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-[#E8E2DC] hover:border-[#C9A882] hover:bg-[#FAF8F5] active:bg-[#F0EBE4] text-[#4B3A3A] text-sm font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A882] focus-visible:ring-offset-2"
          >
            <Mail size={15} />
            מייל
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-28 bg-[#F5F1EC]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A882] text-sm font-medium tracking-[0.2em] uppercase mb-4">
            הקולקציה
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#4B3A3A] mb-4">
            המוצרים שלנו
          </h2>
          <p className="text-[#7A6B6B] text-lg max-w-xl mx-auto">
            כל מוצר נבחר בקפידה כדי לשדרג את סביבת הלמידה והעבודה שלך.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productsData.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
