import { atom } from 'recoil';

export const todoListState = atom({
  key: 'todoListState',
  default: [],
});

export const filtroTarefasState = atom({
  key: 'filtroTarefasState',
  default: 'todas',
});