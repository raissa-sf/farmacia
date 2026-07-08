import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { buscar, deletar } from '../../../services/Service';
import type Produto from '../../../models/Produto';
import { ToastAlerta } from '../../../utils/ToastAlerta';
import { ClipLoader } from 'react-spinners';

function DeletarProduto() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [produto, setProduto] = useState<Produto>({} as Produto);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => { if (id) buscar(`/produtos/${id}`, setProduto); }, [id]);

    async function deletarProduto() {
        setIsLoading(true);
        await deletar(`/produtos/${id}`);
        ToastAlerta('Produto apagado com sucesso!', 'sucesso');
        setIsLoading(false);
        navigate('/produtos');
    }

    return (
        <div className="container w-1/3 mx-auto mt-10">
            <h1 className="text-4xl text-center font-bold mb-4">Deletar Produto</h1>
            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between shadow-lg">
                <header className="py-2 px-6 bg-orange-600 text-white font-bold text-2xl">Produto</header>
                <p className="p-8 text-3xl h-full">{produto.nome}</p>
                <div className="flex">
                    <button className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2" onClick={() => navigate('/produtos')}>Não</button>
                    <button 
                        className="w-full text-slate-100 bg-orange-600 hover:bg-orange-700 py-2 flex items-center justify-center" 
                        onClick={deletarProduto}
                        disabled={isLoading}
                    >
                        {isLoading ? <ClipLoader color="#ffffff" size={20} /> : "Sim"}
                    </button>
                </div>
            </div>
        </div>
    );
}
export default DeletarProduto;