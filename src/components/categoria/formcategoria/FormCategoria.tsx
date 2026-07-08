import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { atualizar, buscar, cadastrar } from '../../../services/Service';
import type Categoria from '../../../models/Categoria';
import { ToastAlerta } from '../../../utils/ToastAlerta';
import { ClipLoader } from 'react-spinners'; // Import

function FormCategoria() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: '', descricao: '' });
    const [isLoading, setIsLoading] = useState<boolean>(false); // Estado

    async function buscarPorId(id: string) { await buscar(`/categorias/${id}`, setCategoria); }

    useEffect(() => { if (id !== undefined) buscarPorId(id); }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({ ...categoria, [e.target.name]: e.target.value });
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true); // Inicia
        if (id !== undefined) {
            await atualizar(`/categorias`, categoria, setCategoria);
            ToastAlerta('Categoria atualizada com sucesso!', 'sucesso');
        } else {
            await cadastrar(`/categorias`, categoria, setCategoria);
            ToastAlerta('Categoria cadastrada com sucesso!', 'sucesso');
        }
        setIsLoading(false); // Finaliza
        navigate('/categorias');
    }

    return (
        <div className="container flex flex-col items-center mx-auto my-8">
            <h1 className="text-4xl font-bold">{id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}</h1>
            <form onSubmit={gerarNovaCategoria} className="w-1/2 flex flex-col gap-4 mt-4">
                <input name="nome" placeholder="Nome" value={categoria.nome} onChange={atualizarEstado} className="border p-2 rounded" />
                <input name="descricao" placeholder="Descrição" value={categoria.descricao} onChange={atualizarEstado} className="border p-2 rounded" />
                <button 
                    className="bg-orange-600 text-white py-2 rounded flex justify-center items-center" 
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? <ClipLoader color="#ffffff" size={24} /> : "Confirmar"}
                </button>
            </form>
        </div>
    );
}
export default FormCategoria;