import './App.css'
import { useState, useEffect } from 'react'
function App() {

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');
  const [diarios, setDiarios] = useState<{ titulo: string; descricao: string; data: string }[]>([]);
  const diariosSalvos = localStorage.getItem('diarios');
  const Submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!titulo || !descricao || !data) {
      alert('Por favor, preencha todos os campos');
      return;
    }
    setDiarios([...diarios, { titulo, descricao, data }]);
    console.log(diarios)
  };

  useEffect(() => {
    localStorage.setItem('diarios', JSON.stringify(diarios));
  }, [diarios]);

  useEffect(() => {
    if (diariosSalvos) {
      setDiarios(JSON.parse(diariosSalvos));
    }
  }, []);


  function Deletar(index: number) {
    setDiarios(diarios.filter((_, i) => i !== index));
  }
  return (
    <div className="App">
      <h1>Diário</h1>
      <form onSubmit={Submit} className='form'>

        <label className="form-label" htmlFor="titulo">Titulo</label>
        <input className="form-input" type="text" id="titulo" name="titulo" value={titulo}
          onChange={(e) => setTitulo(e.target.value)} />

        <label className="form-label" htmlFor="descricao">Descrição</label>
        <textarea className="form-input" id="descricao" name="descricao" value={descricao}
          onChange={(e) => setDescricao(e.target.value)} ></textarea>

        <label className="form-label" htmlFor="data">Data</label>
        <input className="form-input" type="date" id="data" name="data" value={data}
          onChange={(e) => setData(e.target.value)} />

        <button type="submit">Submit</button>
      </form>


      {diarios.map((diario, index) => (
        <div key={index} className="Diarios">
          <section className="diario">
            <h2>{diario.titulo}</h2>
            <p>Descrição: {diario.descricao}</p>
            <p>Data: {diario.data}</p>
            <button className="deletar" onClick={() => Deletar(index)}>
              Deletar
            </button>
          </section>
        </div>
      ))}


    </div>
  )

}

export default App
