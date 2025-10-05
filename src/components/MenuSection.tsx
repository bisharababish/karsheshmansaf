import { MenuItem } from "./MenuItem";

interface MenuItemData {
  name: string;
  price: number;
}

interface MenuSectionProps {
  title: string;
  items: MenuItemData[];
}

export const MenuSection = ({ title, items }: MenuSectionProps) => {
  return (
    <section className="mb-16">
      <div className="mb-10 text-center">
        <h2
          className="inline-block bg-gradient-primary bg-clip-text text-transparent font-bold text-4xl md:text-5xl mb-3"
          style={{ fontFamily: 'Arial' }}
        >
          {title}
        </h2>
        <div className="mx-auto h-1.5 w-28 bg-gradient-primary rounded-full" />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1 max-w-4xl mx-auto">
        {items.map((item, index) => (
          <MenuItem
            key={index}
            name={item.name}
            price={item.price}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
};
