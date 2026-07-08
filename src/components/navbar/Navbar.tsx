import { Link } from 'react-router-dom';
import { ToastAlerta } from '../../utils/ToastAlerta';

function Navbar() {
  return (
    <div className='w-full bg-orange-600 text-white flex justify-center py-4'>
      <div className="container flex flex-wrap justify-between text-lg px-8 gap-4">
        <Link to='/home' className='font-bold text-2xl'>Farmácia</Link>
        
        <div className='flex gap-4 flex-wrap'>
          <Link to='/home' className='hover:underline'>Home</Link>
          
          <Link to='/categorias' onClick={() => ToastAlerta('Carregando categorias...', 'info')}>
            Categorias
          </Link>
          <Link to='/cadastrarcategoria' className='hover:underline'>Nova Categoria</Link>
          
          <Link to='/produtos' onClick={() => ToastAlerta('Carregando produtos...', 'info')}>
            Produtos
          </Link>
          <Link to='/cadastrarproduto' className='hover:underline'>Novo Produto</Link>
        </div>
      </div>
    </div>
  )
}
export default Navbar;