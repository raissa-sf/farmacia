import { Link } from 'react-router-dom';
import type Categoria from '../../../models/Categoria';

interface CardProps { categoria: Categoria; }

function CardCategoria({ categoria }: CardProps) {
    return (
        <div className="border border-orange-600 rounded p-4 flex flex-col gap-2">
            <p className="font-bold text-xl">{categoria.nome}</p>
            <p>{categoria.descricao}</p>
            <div className="flex gap-2">
                <Link to={`/editarcategoria/${categoria.id}`} className="bg-blue-500 text-white px-4 py-1 rounded">Editar</Link>
                <Link to={`/deletarcategoria/${categoria.id}`} className="bg-red-500 text-white px-4 py-1 rounded">Deletar</Link>
            </div>
        </div>
    );
}
export default CardCategoria;