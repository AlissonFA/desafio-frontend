import { describe, expect, it } from "vitest";
import { filterProducts } from "./filterProducts";
import type { Product } from "../pages/Home";

const products: Product[] = [
  {
    id: "1",
    name: "Mouse Gamer",
    price: 100,
    category: "Eletrônicos",
    status: "active",
  },
  {
    id: "2",
    name: "Headset",
    price: 250,
    category: "Áudio",
    status: "inactive",
  },
];

// Agrupando os testes da função de filtro.
describe("filterProducts", () => {
  it("deve filtrar produtos por status ativo", () => {
    const result = filterProducts(products, {
      categoryFilter: "",
      statusFilter: "active",
      minPriceFilter: "",
      maxPriceFilter: "",
    });

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Mouse Gamer");
  });
});