import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { buscar, deletar } from '../../../services/Service';
import type Categoria from '../../../models/Categoria';
import { ToastAlerta } from '../../../utils/ToastAlerta';
import { ClipLoader } from 'react-spinners'; // Import

function DeletarCategoria() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false); // Estado

    useEffect(() => { if (id) buscar(`/categorias/${id}`, setCategoria); }, [id]);

    async function deletarCategoria() {
        setIsLoading(true); // Inicia
        await deletar(`/categorias/${id}`);
        ToastAlerta('Categoria apagada com sucesso!', 'sucesso');
        setIsLoading(false); // Finaliza
        navigate('/categorias');
    }

    return (
        <div className="container w-1/3 mx-auto mt-10">
            <h1 className="text-4xl text-center font-bold mb-4">Deletar Categoria</h1>
            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between shadow-lg">
                <header className="py-2 px-6 bg-orange-600 text-white font-bold text-2xl">Categoria</header>
                <p className="p-8 text-3xl h-full">{categoria.nome}</p>
                <div className="flex">
                    <button className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2" onClick={() => navigate('/categorias')}>Não</button>
                    <button 
                        className="w-full text-slate-100 bg-orange-600 hover:bg-orange-700 flex items-center justify-center py-2"
                        onClick={deletarCategoria}
                        disabled={isLoading}
                    >
                        {isLoading ? <ClipLoader color="#ffffff" size={20} /> : "Sim"}
                    </button>
                </div>
            </div>
        </div>
    );
}
export default DeletarCategoria;