import React, { useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { todoListState } from '../atoms/todoListAtom';
import { filteredTodoListState } from '../selectors/filteredTodoListSelector';

function ListaDeTarefas() {
  const [tarefas, setTarefas] = useRecoilState(todoListState);
  const tarefasFiltradas = useRecoilValue(filteredTodoListState);
  const [input, setInput] = useState('');

  const adicionarTarefa = () => {
    if (input.trim() === '') return;
    setTarefas([...tarefas, { 
      id: Math.random().toString(36).substr(2, 9), 
      text: input, 
      isComplete: false 
    }]);
    setInput('');
  };

  const marcarConcluida = (id) => {
    const novasTarefas = tarefas.map((t) =>
      t.id === id ? { ...t, isComplete: !t.isComplete } : t
    );
    setTarefas(novasTarefas);
  };

  const removerTarefa = (id) => {
    const novasTarefas = tarefas.filter((t) => t.id !== id);
    setTarefas(novasTarefas);
  };

  return (
    <div className="container">
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Adicionar tarefa" 
      />
      <button onClick={adicionarTarefa}>Adicionar</button>
      <ul>
        {tarefasFiltradas.map((tarefa) => (
          <li key={tarefa.id}>
            <span
              style={{ textDecoration: tarefa.isComplete ? 'line-through' : 'none' }}
            >
              {tarefa.text}
            </span>
            <button onClick={() => marcarConcluida(tarefa.id)}>
              {tarefa.isComplete ? 'Desmarcar' : 'Concluir'}
            </button>   
            <button onClick={() => removerTarefa(tarefa.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaDeTarefas;