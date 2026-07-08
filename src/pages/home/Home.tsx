import { Link } from 'react-router-dom';
import FarmaciaImg from '../../assets/farmacia.png'; 

function Home() {
  return (
    <div className="bg-orange-50 min-h-screen flex flex-col items-center justify-center p-8">
      
      <div className="text-center animate-fade-in">
        <h2 className="text-orange-600 text-5xl font-bold mb-4">Bem-vindo à Farmácia</h2>
        <p className="text-slate-700 text-xl mb-8">Gestão inteligente e rápida de seus produtos e categorias.</p>
        
        <div className="flex gap-4 justify-center">
          <Link 
            to="/produtos" 
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition duration-300 transform hover:scale-105"
          >
            Ver Produtos
          </Link>
          <Link 
            to="/categorias" 
            className="bg-white text-orange-600 border border-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-orange-100 transition duration-300 transform hover:scale-105"
          >
            Ver Categorias
          </Link>
        </div>
      </div>
      
      <img 
        src={FarmaciaImg} 
        alt="Ilustração de Farmácia Digital" 
        className="mt-12 w-64 md:w-1/3 opacity-90 transition-opacity hover:opacity-100"
      />
    </div>
  )
}

export default Home;