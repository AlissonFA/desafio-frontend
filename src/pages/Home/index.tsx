import "./styles.scss";
import Trash from '../../assets/icons/trash.svg'

function Home() {
  return (
    <div className="container">
      <form>
        <h1>Cadastro de Produtos</h1>
        <input type="text" placeholder="Nome do produto" />
        <input type="number" placeholder="Valor do produto" />
        <input type="text" placeholder="Categoria do produto" />
        <button>Cadastrar</button>
      </form>
      
      <div>
        <div>
          <p>Nome: </p>
          <p>Valor: </p>
          <p>Categoria: </p>
        </div>

        <button>
          <img src={Trash} alt="Excluir" />
        </button>
      </div>
    </div>
  );
}

export default Home;
