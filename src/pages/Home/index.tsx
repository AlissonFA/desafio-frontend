import { useEffect, useState, useRef } from "react";
import "./styles.scss";
import Trash from "../../assets/icons/trash.svg";

function Home() {
  const [products, setProducts] = useState([]);

  const inputName = useRef<HTMLInputElement>(null)
  const inputPrice = useRef<HTMLInputElement>(null)
  const inputCategory = useRef<HTMLInputElement>(null)

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch('http://localhost:3000/products')

      const data = await response.json()

      setProducts(data)
    }

    fetchProducts()
  }, [])

  console.log(products)

  async function createProduct() {
    const newProduct = {
      name: inputName.current?.value,
      price: Number(inputPrice.current?.value),
      category: inputCategory.current?.value,
      status: `active`
    }

    console.log(newProduct)
  }

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Produtos</h1>
        <input name="name" type="text" placeholder="Nome do produto" ref={inputName} />
        <input name="price" type="number" placeholder="Valor do produto" ref={inputPrice} />
        <input name="category" type="text" placeholder="Categoria do produto" ref={inputCategory} />
        <button type="button" onClick={createProduct}>Cadastrar</button>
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
