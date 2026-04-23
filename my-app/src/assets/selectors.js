import { selector } from "recoil";
import { todoListState } from "./user";
import {filtroState} from "./filtro";

export const todoListFilteredState = selector({
    
    
    key: 'todoListFilteredState',
    get: ({get}) => {
    
const filtro = get ( filtroState);

const tarefas = get (todoListState);

switch (filtro) {

    case 'comcluidas':

        return tarefas.filter((tarefa) => tarefa.concluida);
    case 'pendentes':
        return tarefas.filter((tarefa) => !tarefa.concluida);
    default:
        return tarefas;
}
    },
}); 