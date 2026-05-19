import { useEffect, useState, useRef } from "react";
import "./styles.scss";
import Trash from "../../assets/icons/trash.svg";
import Edit from "../../assets/icons/edit.svg";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  status: string;
};

function Home() {
  // Estado que armazena os produtos.
  const [products, setProducts] = useState<Product[]>([]);

  const inputName = useRef<HTMLInputElement>(null);
  const inputPrice = useRef<HTMLInputElement>(null);
  const inputCategory = useRef<HTMLInputElement>(null);

  // Filtro.
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [minPriceFilter, setMinPriceFilter] = useState("");
  const [maxPriceFilter, setMaxPriceFilter] = useState("");

  // Feedback.
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Busca os produtos da API.
  async function fetchProducts() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch("http://localhost:3000/products");

      if (!response.ok) {
        throw new Error("Erro ao buscar produtos.");
      }

      const data = await response.json();

      setProducts(data);
    } catch {
      setErrorMessage("Não foi possível carregar os produtos.");
    } finally {
      setIsLoading(false);
    }
  }

  // Executa a busca ao carregar a página.
  useEffect(() => {
    void fetchProducts();
  }, []);

  // Cria ou atualiza um novo produto.
  async function createProduct() {
    // Validação
    const name = inputName.current?.value.trim();
    const price = Number(inputPrice.current?.value);
    const category = inputCategory.current?.value.trim();

    if (!name || !category || price <= 0) {
      alert("Por favor, preencha todos os campos corretamente.");
      return;
    }

    const newProduct = {
      name,
      price,
      category,
      status: "active",
    };

    if (editingProductId) {
      // Atualiza o produto selecionado na API.
      await fetch(`http://localhost:3000/products/${editingProductId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      setEditingProductId(null);
    } else {
      // Envia o novo produto para a API.
      await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });
    }

    await fetchProducts();

    inputName.current!.value = "";
    inputPrice.current!.value = "";
    inputCategory.current!.value = "";

    setSuccessMessage(
      editingProductId
        ? "Produto atualizado com sucesso!"
        : "Produto cadastrado com sucesso!",
    );
  }

  // Exclui um produto pelo id.
  async function deleteProduct(id: string) {
    await fetch(`http://localhost:3000/products/${id}`, {
      method: "DELETE",
    });

    await fetchProducts();

    setSuccessMessage("Produto excluído com sucesso!");
  }

  // Estado que armazena o ID do produto selecionado.
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Preenche o formulário com os dados do produto selecionado.
  function selectProductToEdit(product: Product) {
    inputName.current!.value = product.name;
    inputPrice.current!.value = String(product.price);
    inputCategory.current!.value = product.category;

    setEditingProductId(product.id);
  }

  function normalizeText(text: string) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Filtro
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      categoryFilter === "" ||
      normalizeText(product.category).includes(normalizeText(categoryFilter));

    const matchesStatus =
      statusFilter === "" || product.status === statusFilter;

    const matchesMinPrice =
      minPriceFilter === "" || product.price >= Number(minPriceFilter);

    const matchesMaxPrice =
      maxPriceFilter === "" || product.price <= Number(maxPriceFilter);

    return (
      matchesCategory && matchesStatus && matchesMinPrice && matchesMaxPrice
    );
  });

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Produtos</h1>
        <input
          name="name"
          type="text"
          placeholder="Nome do produto"
          ref={inputName}
        />
        <input
          name="price"
          type="number"
          placeholder="Valor do produto"
          ref={inputPrice}
        />
        <input
          name="category"
          type="text"
          placeholder="Categoria do produto"
          ref={inputCategory}
        />
        <button type="button" onClick={createProduct}>
          {editingProductId ? "Salvar edição" : "Cadastrar"}
        </button>
      </form>

      <section className="filters">
        <h1>Filtros</h1>
        <input
          type="text"
          placeholder="Filtrar por categoria"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        />

        <input
          type="number"
          placeholder="Preço mínimo"
          value={minPriceFilter}
          onChange={(event) => setMinPriceFilter(event.target.value)}
        />

        <input
          type="number"
          placeholder="Preço máximo"
          value={maxPriceFilter}
          onChange={(event) => setMaxPriceFilter(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="">Todos os status</option>
          <option value="active">Ativo</option>
          <option value="inactive">Inativo</option>
        </select>
      </section>

      <div className="feedback-area">
        {isLoading && <p className="feedback">Carregando produtos...</p>}

        {errorMessage && (
          <p className="feedback feedback-error">{errorMessage}</p>
        )}

        {successMessage && (
          <p className="feedback feedback-success">{successMessage}</p>
        )}
      </div>

      <div className="products-list">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <div>
              <p>
                Nome: <span>{product.name}</span>
              </p>
              <p>
                Valor: <span>{product.price}</span>
              </p>
              <p>
                Categoria: <span>{product.category}</span>
              </p>
            </div>
            <div className="buttons">
              <div>
                <button
                  type="button"
                  onClick={() => selectProductToEdit(product)}
                >
                  <img src={Edit} alt="Editar" />
                </button>
              </div>
              <div>
                <button type="button" onClick={() => deleteProduct(product.id)}>
                  <img src={Trash} alt="Excluir" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
