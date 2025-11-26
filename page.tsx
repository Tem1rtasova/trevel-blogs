export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{ backgroundImage: "url('/images/home-bg.jpg')" }}
    >
      {/* затемнение */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Контент */}
      <div className="relative z-10 flex flex-col items-center justify-center text-white gap-6">

        {/* Instagram */}
        <div className="flex items-center gap-3 text-xl">
          <img src="/icons/instagram.png" className="w-8 h-8" />
          <a
            href="https://instagram.com/tem1rtasova"
            target="_blank"
            className="hover:text-pink-300"
          >
            @tem1rtasova
          </a>
        </div>

        {/* Email */}
        <div className="flex items-center gap-3 text-xl">
          <img src="/icons/email.png" className="w-8 h-8" />
          <a
            href="mailto:tem1rtasova@mail.ru"
            className="hover:text-pink-300"
          >
            tem1rtasova@mail.ru
          </a>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3 text-xl">
          <img src="/icons/phone.png" className="w-8 h-8" />
          <a href="tel:+77066210106" className="hover:text-pink-300">
            +7 706 621 0106
          </a>
        </div>

      </div>
    </div>
  );
}
