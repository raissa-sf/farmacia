import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className='w-full bg-orange-600 text-white flex justify-center py-4'>
      <div className="container flex justify-between text-lg px-8">
        <Link to='/home' className='font-bold text-2xl'>Farmácia</Link>
        <div className='flex gap-4'>
          <Link to='/home' className='hover:underline'>Home</Link>
          <Link to='/categorias' className='hover:underline'>Categorias</Link>
        </div>
      </div>
    </div>
  )
}
export default Navbar;