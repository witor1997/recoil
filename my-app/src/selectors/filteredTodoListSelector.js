import { selector } from 'recoil';
import { todoListState, filtroTarefasState } from '../atoms/todoListAtom';

export const filteredTodoListState = selector({
  key: 'filteredTodoListState',
  get: ({ get }) => {
    const filtro = get(filtroTarefasState);
    const tarefas = get(todoListState);
    switch (filtro) {
      case 'concluidas':
        return tarefas.filter((tarefa) => tarefa.isComplete);
      case 'pendentes':
        return tarefas.filter((tarefa) => !tarefa.isComplete);
      default:
        return tarefas;
    }
  },
});