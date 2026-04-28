
function App() {

  function eviar() {
    console.log('Deu certo')
  }
  
  return (
    <>
      <header className="bg-blue-400 h-20 flex justify-center items-center">
        <h1>Ola, mundo!</h1>
      </header>

      <div className="flex justify-center gap-1">
        <button className="bg-blue-200 p-4 rounded-2xl mt-3 cursor-pointer hover:border border-blue-800" onClick={eviar}>Enviar</button>
        <button className="bg-blue-200 p-4 rounded-2xl mt-3 cursor-pointer hover:border border-blue-800" onClick={eviar}>Enviar</button>
       
      </div>
    </>
  )
}

export default App
