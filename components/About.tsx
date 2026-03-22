const pillars = [
  {
    word: "Standard",
    hebrew: "סטנדרט",
    color: "bg-[#4B3A3A]",
    text: "text-white",
    description:
      "איכות חיים בלתי מתפשרת — חיונית להצלחה. כל מוצר עובר בחירה קפדנית שמבטיחה שרק הטוב ביותר מגיע אליך.",
  },
  {
    word: "Stand",
    hebrew: "בלוט",
    color: "bg-[#C9A882]",
    text: "text-[#4B3A3A]",
    description:
      "להתבלט על מנת למקסם את הפוטנציאל שלך. סביבת עבודה שנבנתה בכוונה — כי הדרך שבה אתה עובד מגדירה את התוצאות.",
  },
  {
    word: "Art",
    hebrew: "אמנות",
    color: "bg-[#FAF8F5]",
    text: "text-[#4B3A3A]",
    border: "border border-[#E8E2DC]",
    description:
      "היצירתיות שכל מוצר מביא איתו. עיצוב שהוא לא רק פונקציונלי — אלא מעורר השראה בכל פעם שאתה יושב לעבוד.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#C9A882] text-sm font-medium tracking-[0.2em] uppercase mb-4">
            הסיפור שלנו
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#4B3A3A] mb-6">
            מאחורי השם
          </h2>
          <p className="text-[#7A6B6B] text-lg leading-relaxed max-w-2xl mx-auto">
            הסטנדרט הוא מותג לשדרוג החיים שלך, המיועד לאנשים שלא מתפשרים על
            איכות סביבת העבודה שלהם על מנת להגיע לתוצאות מבטיחות.
          </p>
        </div>

        {/* Name breakdown — 3 pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {pillars.map((p) => (
            <div
              key={p.word}
              className={`rounded-2xl p-8 ${p.color} ${p.border ?? ""} shadow-brand`}
            >
              <div className={`mb-6 ${p.text}`}>
                <span className="font-heading font-bold text-5xl tracking-tight">
                  {p.word}
                </span>
                <span className="block text-lg font-medium mt-1 opacity-70">
                  {p.hebrew}
                </span>
              </div>
              <p
                className={`text-base leading-[1.8] ${
                  p.text === "text-white"
                    ? "text-white/80"
                    : "text-[#7A6B6B]"
                }`}
              >
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vision story */}
        <div className="bg-white rounded-3xl p-10 md:p-14 shadow-brand max-w-4xl mx-auto text-center">
          <div className="w-14 h-0.5 bg-[#C9A882] mx-auto mb-8" />
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-[#4B3A3A] mb-6">
            איך זה התחיל
          </h3>
          <p className="text-[#7A6B6B] text-lg leading-[1.9] max-w-2xl mx-auto">
            המותג הוקם מתוך הבנה עמוקה שסביבת עבודה מאורגנת ומעוצבת היא לא
            פריווילגיה — היא הבסיס להצלחה. אנחנו כאן כדי לעזור לך להגיע
            הכי רחוק שאפשר.
          </p>
          <p className="text-[#C9A882] font-medium text-base mt-6 tracking-wide">
            — מייסדת הסטנדרט
          </p>
        </div>
      </div>
    </section>
  );
}
