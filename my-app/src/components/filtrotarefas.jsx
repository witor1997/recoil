import { useSetRecoilState } from 'recoil';
import { filtroTarefasState } from '../atoms/todoListAtom';

export const FILTROS = {
    TODAS: 'todas',
    CONCLUIDAS: 'concluidas',
    PENDENTES: 'pendentes'
};

function FiltroTarefas() {
    const setFiltro = useSetRecoilState(filtroTarefasState);

    return (    
        <div>
         <button onClick={() => setFiltro(FILTROS.TODAS)}>Todas</button>
         <button onClick={() => setFiltro(FILTROS.CONCLUIDAS)}>Concluídas</button>
         <button onClick={() => setFiltro(FILTROS.PENDENTES)}>Pendentes</button>
        </div>
    );
}               

export default FiltroTarefas;