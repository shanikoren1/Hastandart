export default function Footer() {
  return (
    <footer className="bg-[#3A2B2B] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-heading font-bold text-white/80 text-lg tracking-tight">
          הסטנדרט
        </span>
        <p className="text-white/30 text-sm text-center">
          © {new Date().getFullYear()} Hastandart. כל הזכויות שמורות.
        </p>
        <div className="flex items-center gap-6 text-white/40 text-sm">
          <a
            href="https://wa.me/972545212666"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C9A882] transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#C9A882]"
          >
            WhatsApp
          </a>
          <a
            href="mailto:hastandart1@gmail.com"
            className="hover:text-[#C9A882] transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#C9A882]"
          >
            מייל
          </a>
        </div>
      </div>
    </footer>
  );
}
