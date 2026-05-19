import "./styles.scss";
import Trash from "../../assets/icons/trash.svg";

function Home() {
  const products = [
    {
      id: "1",
      name: "Teclado gamer",
      price: 100,
      category: "Eletrônicos",
    },
    {
      id: "2",
      name: "Mouse gamer",
      price: 50,
      category: "Eletrônicos",
    },
  ];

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
            <p>Nome: {product.name}</p>
            <p>Valor: {product.price}</p>
            <p>Categoria: {product.category}</p>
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
