import { useEffect, useState } from 'react';
import { buscar } from '../../../services/Service';
import type Produto from '../../../models/Produto';
import CardProduto from '../cardproduto/CardProduto';

function ListarProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    useEffect(() => { buscar('/produtos', setProdutos); }, []);

    return (
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
            {produtos.map(p => <CardProduto key={p.id} produto={p} />)}
        </div>
    );
}
export default ListarProdutos;