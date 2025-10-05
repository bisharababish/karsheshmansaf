import { MenuHeader } from "@/components/MenuHeader";
import { MenuSection } from "@/components/MenuSection";

const Index = () => {
  const menuItems = [
    { name: "وجبة منسف لشخص", price: 70 },
    { name: "وجبة كرشات وفوارغ", price: 70 },
    { name: "وجبة رأس خروف مع لبن", price: 60 },
    { name: "وجبة ورق عنب مع لحمة قص", price: 60 },
    { name: "قطعة لحمة", price: 50 },
    { name: "مشروبات غازية", price: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <MenuHeader />

      <main className="container mx-auto px-6 md:px-8 py-20">
        <MenuSection title="كرشة و منسف" items={menuItems} />
      </main>
    </div>
  );
};

export default Index;
