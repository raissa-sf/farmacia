import { Link } from 'react-router-dom';
import type Produto from '../../../models/Produto';

interface CardProps { produto: Produto; }

function CardProduto({ produto }: CardProps) {
    return (
        <div className="border border-orange-600 rounded-lg p-4 flex flex-col gap-2 shadow-md">
            <img src={produto.foto} alt={produto.nome} className="w-full h-40 object-cover" />
            <p className="font-bold text-xl">{produto.nome}</p>
            <p>Laboratório: {produto.laboratorio}</p>
            <p className="font-bold">Preço: R$ {produto.preco.toFixed(2)}</p>
            <p className="text-sm text-gray-600">Categoria: {produto.categoria?.nome}</p>
            <div className="flex gap-2 mt-2">
                <Link to={`/editarproduto/${produto.id}`} className="bg-blue-500 text-white px-4 py-1 rounded">Editar</Link>
                <Link to={`/deletarproduto/${produto.id}`} className="bg-red-500 text-white px-4 py-1 rounded">Deletar</Link>
            </div>
        </div>
    );
}
export default CardProduto;