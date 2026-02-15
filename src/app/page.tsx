import { cookies } from "next/headers";
import Image from "next/image";

export default async function HomePage() {
  const cookiesStore = await cookies();
  const variant = cookiesStore.get("ab_variant")?.value || "A";
  return (
    <main className="relative h-screen w-full bg-black text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400"
          className="h-full w-full object-cover opacity-60"
          alt="Cover"
          width={0}
          height={0}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-6 pb-12">
        <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase mb-2">
          🔥 Популярно сегодня
        </span>

        <h1 className="text-4xl font-extrabold mb-4 leading-tight">
          {variant === "A" ? "Эхо Сингулярности" : "Твой ИИ-кошмар начинается"}
        </h1>

        <p className="text-gray-300 mb-8 line-clamp-3">
          В 2045 году грань между человеком и машиной стерлась. Но одна ошибка в
          коде может стоить жизни всему городу...
        </p>

        <button className="w-full bg-gradient-to-r from-purple-600 to-blue-500 py-4 rounded-2xl font-bold text-lg active:scale-95 transition-transform shadow-lg shadow-purple-500/30">
          {variant === "A" ? "Читать главу 1" : "Начать бесплатно"}
        </button>

        <p className="text-center text-xs text-gray-500 mt-4 italic">
          Присоединяйтесь к 10,000+ читателей
        </p>
      </div>
    </main>
  );
}
