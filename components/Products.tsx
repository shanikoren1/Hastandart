"use client";

import { MessageCircle, Mail } from "lucide-react";

const products = [
  {
    name: "מחברת Hastandart Study Essentials",
    price: "₪55",
    description: "מחברת פרימיום עם גומי סגירה עמיד לעיצוב סביבת למידה אופטימלית.",
    image: null,
    imagePlaceholder: "400x320",
  },
  {
    name: "ארגונית פונקציונלית",
    price: "₪120",
    description: "ארגונית מעוצבת ורחבה לשמירה על סדר מקסימלי בציוד האישי וכלי הכתיבה.",
    image: "/images/ארגונית.png",
    imagePlaceholder: "400x320",
  },
  {
    name: "מחשבון מדעי מתקדם KX-1286G",
    price: "₪95",
    description: "כלי חיוני לסטודנטים ולאנשי מקצוע.",
    image: null,
    imagePlaceholder: "400x320",
  },
  {
    name: "כיסוי הגנה למחשב נייד / טאבלט",
    price: "₪129",
    description: "מגוון צבעים וגדלים להגנה בסטייל.",
    image: "/images/laptop_case.jpg",
    imagePlaceholder: "400x320",
  },
  {
    name: "בקבוק שתייה מבודד (Owala)",
    price: "₪119",
    description: "שמירה על רוויה וריכוז לאורך כל היום.",
    image: "/images/owala_ורוד_32.png",
    imagePlaceholder: "400x320",
  },
  {
    name: "מגן מסך Paperlike",
    price: "₪95",
    description: "תחושת כתיבה על נייר לדיוק מקסימלי באייפד.",
    image: "/images/paparlike.jpg",
    imagePlaceholder: "400x320",
  },
  {
    name: "כבל Baseus USB-C פרימיום",
    price: "₪45",
    description: "טעינה והעברת נתונים מהירה.",
    image: "/images/type_C_apple_carplay.png",
    imagePlaceholder: "400x320",
  },
  {
    name: "אביזרים ומחזיקי מפתחות",
    price: "₪55",
    description: "טאץ׳ אישי לציוד הלימודי.",
    image: null,
    imagePlaceholder: "400x320",
  },
];

function ProductCard({ product }: { product: (typeof products)[0] }) {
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
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              const t = e.target as HTMLImageElement;
              t.src = `https://placehold.co/${product.imagePlaceholder}/F0EBE4/7A6B6B?text=${encodeURIComponent(product.name)}`;
            }}
          />
        ) : (
          <img
            src={`https://placehold.co/${product.imagePlaceholder}/F0EBE4/7A6B6B?text=📦`}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}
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
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
