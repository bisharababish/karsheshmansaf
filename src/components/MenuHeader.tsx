import { Phone, MapPin } from "lucide-react";

export const MenuHeader = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-hero py-24 px-8 text-center shadow-[var(--shadow-elegant)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="mb-3 font-bold text-accent text-6xl md:text-7xl drop-shadow-lg" style={{ fontFamily: 'Arial' }}>
            كرشة و منسف
          </h1>
          <div className="mx-auto my-8 h-1.5 w-40 bg-accent/20 rounded-full" />
        </div>

        <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <p className="mb-5 font-light text-accent/90 text-2xl md:text-3xl tracking-wide">
            RESTAURANT MENU
          </p>
          <p className="font-serif text-accent/80 text-xl md:text-2xl italic">
            ⋯ FOOD ⋯
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3.5 text-accent/80 text-base animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            <span>بيت جالا- مجمع النورمندي الطابق الاول</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            <span dir="ltr">+970592014434</span>
          </div>

        </div>
      </div>

      <div className="absolute top-10 right-10 h-40 w-40 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-10 left-10 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />
    </header>
  );
};
