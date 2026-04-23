import { useRecoilState } from 'recoil';
// Verifique se o estado do filtro está definido em '../state/user' ou outro arquivo
import { filtrotareTarefasState } from '../state/user';

function filtrotareTarefas() {
    const [filtro, setFiltro] = useRecoilState(filtrotareTarefasState);

    return (    
        <div>
         <button onClick={() => setfiltro('todas')}>Todas</button>
         <button onClick={() => setfiltro('concluidas')}>Concluídas</button>
         <button onClick={() => setfiltro('pendentes')}>Pendentes</button>
        </div>
    );
}               

export default filtrotareTarefas;