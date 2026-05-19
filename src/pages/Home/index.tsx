import { useEffect, useState } from "react";
import "./styles.scss";
import Trash from "../../assets/icons/trash.svg";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch('http://localhost:3000/products')

      const data = await response.json()

      setProducts(data)
    }

    fetchProducts()
  }, [])

  console.log(products)

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Produtos</h1>
        <input name="name" type="text" placeholder="Nome do produto" />
        <input name="price" type="number" placeholder="Valor do produto" />
        <input name="category" type="text" placeholder="Categoria do produto" />
        <button>Cadastrar</button>
      </form>

      {products.map((product) => (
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

          <button>
            <img src={Trash} alt="Excluir" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
