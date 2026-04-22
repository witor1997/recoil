import React, { useState } from 'react';
import { useRecoilState } from 'recoil';
// Importamos o átomo que você criou no arquivo user.js
import { todoListState } from '../state/user';

function TodoList() {
  // O useRecoilState retorna o estado atual e a função para atualizá-lo
  const [todoList, setTodoList] = useRecoilState(todoListState);
  const [inputValue, setInputValue] = useState('');

  const addItem = () => {
    // Para atualizar o estado global, usamos a função setTodoList
    setTodoList((oldTodoList) => [
      ...oldTodoList,
      {
        id: Math.random().toString(36).substr(2, 9),
        text: inputValue,
        isComplete: false,
      },
    ]);
    setInputValue(''); // Limpa o campo de input local
  };

  return (
    <div>
      <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <button onClick={addItem}>Adicionar Tarefa</button>

      <ul>
        {todoList.map((todoItem) => (
          <li key={todoItem.id}>{todoItem.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;