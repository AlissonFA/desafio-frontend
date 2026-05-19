import type { Product } from "../pages/Home";

type FilterParams = {
  categoryFilter: string;
  statusFilter: string;
  minPriceFilter: string;
  maxPriceFilter: string;
};

export function filterProducts(products: Product[], filters: FilterParams) {
  return products.filter((product) => {
    const matchesCategory =
      filters.categoryFilter === "" ||
      product.category
        .toLowerCase()
        .includes(filters.categoryFilter.toLowerCase());

    const matchesStatus =
      filters.statusFilter === "" || product.status === filters.statusFilter;

    const matchesMinPrice =
      filters.minPriceFilter === "" ||
      product.price >= Number(filters.minPriceFilter);

    const matchesMaxPrice =
      filters.maxPriceFilter === "" ||
      product.price <= Number(filters.maxPriceFilter);

    return (
      matchesCategory &&
      matchesStatus &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });
}