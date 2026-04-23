import { useRecoilState } from 'recoil';
// Verifique se o estado do filtro está definido em '../state/user' ou outro arquivo
import { filtrotareTarefasState } from '../state/user';

function filtrotareTarefas() {
    const [filtro, setFiltro] = useRecoilState(filtrotareTarefasState);

    return (    
        <div>
         <button onClick={() => setFiltro('todas')}>Todas</button>
         <button onClick={() => setFiltro('concluidas')}>Concluídas</button>
         <button onClick={() => setFiltro('pendentes')}>Pendentes</button>
        </div>
    );
}               

export default filtrotareTarefas;