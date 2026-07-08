import { LinkedinLogoIcon, GithubLogoIcon } from "@phosphor-icons/react"

function Footer() {
  const data = new Date().getFullYear()

  return (
    <div className="flex flex-col items-center justify-center bg-orange-600 text-white py-6 mt-10">
      <div className="container flex flex-col items-center gap-2">
        <p className='text-xl font-bold'>Raissa Santos Feitosa | Copyright: {data}</p>
        <p className='text-sm opacity-80'>Projeto de Farmácia - Desenvolvimento Web</p>
        
        <div className='flex gap-4 mt-2'>
          <a href="https://www.linkedin.com/in/raissasantosfeitosa" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
            <LinkedinLogoIcon size={32} weight='bold' />
          </a>
          <a href="https://github.com/raissa-sf" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
            <GithubLogoIcon size={32} weight='bold' />
          </a>
        </div>
      </div>
    </div>
  )
}
export default Footer;