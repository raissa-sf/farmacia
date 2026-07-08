import { useEffect, useState } from 'react';
import { buscar } from '../../../services/Service';
import type Categoria from '../../../models/Categoria';
import CardCategoria from '../cardcategoria/CardCategoria';

function ListarCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    useEffect(() => { buscar('/categorias', setCategorias); }, []);

    return (
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
            {categorias.map(c => <CardCategoria key={c.id} categoria={c} />)}
        </div>
    );
}
export default ListarCategorias;