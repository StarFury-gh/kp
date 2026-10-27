import { PcComponentsList, CatalogFilters } from "@/shared/ui";
import type { Component } from "@/shared/types";
import useComponents from "@/shared/hooks/useComponents";

function ComponentsCatalog() {
  const { components } = useComponents();

  const filters = {};

  const addToCart = (c: Component) => {
    const currentCart = localStorage.getItem("cart");

    if (!currentCart) {
      const newCart = [c];
      localStorage.setItem("cart", JSON.stringify(newCart));
    } else {
      const cart: Array<Component> = JSON.parse(currentCart);
      cart.push(c);
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  };

  const handleFiltersChange = () => {};

  return (
    <div className="flex sm:flex-col md:flex-row p-4">
      <div className="flex-1">
        <CatalogFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />
      </div>
      <div className="flex-3">
        <PcComponentsList components={components} onComponentAdd={addToCart} />
      </div>
    </div>
  );
}

export default ComponentsCatalog;
