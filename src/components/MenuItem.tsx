import { Card } from "@/components/ui/card";

interface MenuItemProps {
  name: string;
  price: number;
  imagePlaceholder?: boolean;
  delay?: number;
}

export const MenuItem = ({ name, price, imagePlaceholder = true, delay = 0 }: MenuItemProps) => {
  return (
    <Card
      className="group relative overflow-hidden border-0 bg-white/90 backdrop-blur-md transition-all duration-500 active:scale-[0.98] hover:shadow-2xl hover:shadow-amber-900/10 hover:-translate-y-1 animate-fade-in"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-transparent to-orange-50/30 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500" />

      <div className="relative flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-5 sm:p-8">
        {imagePlaceholder && (
          <div className="flex-shrink-0 w-full sm:w-28 md:w-32 h-28 sm:h-28 md:h-32 rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-50 flex items-center justify-center shadow-lg ring-2 ring-amber-200/50 group-hover:ring-amber-300/70 transition-all duration-500">
            <div className="text-center">
              <div className="text-amber-700/60 text-xs uppercase tracking-widest font-semibold">Photo</div>
            </div>
          </div>
        )}

        <div className="flex-1 w-full min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <h3 className="font-semibold text-gray-800 text-xl sm:text-2xl md:text-3xl transition-all duration-300 group-hover:text-amber-700 text-center sm:text-right" style={{ fontFamily: 'Arial' }}>
              {name}
            </h3>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-amber-300/60 via-amber-200/40 to-transparent" />
            <div className="flex items-baseline justify-center sm:justify-end gap-2 text-center sm:text-right bg-gradient-to-br from-amber-600 to-orange-600 bg-clip-text">
              <div className="font-bold text-transparent text-3xl sm:text-3xl md:text-4xl">{price}</div>
              <div className="text-amber-600/80 text-base sm:text-sm md:text-base font-medium">ILS</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </Card>
  );
};