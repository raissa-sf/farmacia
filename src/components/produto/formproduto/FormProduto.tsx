import { type ChangeEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { atualizar, buscar, cadastrar } from '../../../services/Service';
import type Produto from '../../../models/Produto';
import type Categoria from '../../../models/Categoria';
import { ToastAlerta } from '../../../utils/ToastAlerta';
import { ClipLoader } from 'react-spinners';

function FormProduto() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [produto, setProduto] = useState<Produto>({} as Produto);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        buscar('/categorias', setCategorias);
        if (id) buscar(`/produtos/${id}`, setProduto);
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        if (e.target.name === 'categoria') {
            const categoria = categorias.find(c => c.id.toString() === e.target.value);
            setProduto({ ...produto, categoria: categoria || null });
        } else {
            setProduto({ 
                ...produto, 
                [e.target.name]: e.target.name === 'preco' || e.target.name === 'quantidade' 
                                 ? Number(e.target.value) 
                                 : e.target.value 
            });
        }
    }

    async function salvar(e: React.FormEvent) {
        e.preventDefault();
        if (!produto.categoria) {
            ToastAlerta('Selecione uma categoria!', 'erro');
            return;
        }

        setIsLoading(true);
        if (id) await atualizar('/produtos', produto, setProduto);
        else await cadastrar('/produtos', produto, setProduto);
        
        setIsLoading(false);
        ToastAlerta('Produto salvo com sucesso!', 'sucesso');
        navigate('/produtos');
    }

    return (
        <form onSubmit={salvar} className="container mx-auto flex flex-col gap-4 p-8 w-1/2">
            <h1 className="text-2xl font-bold">Cadastrar Produto</h1>
            
            <input name="nome" placeholder="Nome" value={produto.nome || ''} onChange={atualizarEstado} className="border p-2" />
            <input name="descricao" placeholder="Descrição" value={produto.descricao || ''} onChange={atualizarEstado} className="border p-2" />
            <input name="quantidade" type="number" placeholder="Quantidade" value={produto.quantidade || ''} onChange={atualizarEstado} className="border p-2" />
            <input name="laboratorio" placeholder="Laboratório" value={produto.laboratorio || ''} onChange={atualizarEstado} className="border p-2" />
            <input name="preco" type="number" placeholder="Preço" value={produto.preco || ''} onChange={atualizarEstado} className="border p-2" />
            <input name="foto" placeholder="Link da Foto" value={produto.foto || ''} onChange={atualizarEstado} className="border p-2" />
            
            <select name="categoria" onChange={atualizarEstado} value={produto.categoria?.id || ''} className="border p-2">
                <option value="">Selecione uma categoria</option>
                {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
            </select>
            
            <button 
                className="bg-orange-600 text-white py-2 rounded font-bold flex items-center justify-center" 
                type="submit"
                disabled={isLoading}
            >
                {isLoading ? <ClipLoader color="#ffffff" size={24} /> : "Salvar"}
            </button>
        </form>
    );
}
export default FormProduto;