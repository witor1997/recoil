import React from 'react';
import ListaDeTarefas from './components/listadetarefas';
import FiltroTarefas from './components/filtroTarefas';
import './App.css'

function App() {
  return (
    <div className="App">
      <h1>Minha Lista de Tarefas (Recoil)</h1>
      <FiltroTarefas />
      <ListaDeTarefas />
    </div>
  );
}

export default App;
