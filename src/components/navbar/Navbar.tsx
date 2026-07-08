import { Link } from 'react-router-dom';
import { ToastAlerta } from '../../utils/ToastAlerta';

function Navbar() {
  return (
    <div className='w-full bg-orange-600 text-white flex justify-center py-4'>
      <div className="container flex justify-between text-lg px-8">
        <Link to='/home' className='font-bold text-2xl'>Farmácia</Link>
        <div className='flex gap-4'>
          <Link to='/home' className='hover:underline'>Home</Link>
          <Link to='/categorias' onClick={() => ToastAlerta('Carregando categorias...', 'info')}>
            Categorias
          </Link>
          <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
        </div>
      </div>
    </div>
  )
}
export default Navbar;