import { useEffect, useState } from 'react'
import { perfil } from '../dados.js'

const links = [
  ['#experiencia', 'Experiência'],
  ['#sobre', 'Sobre'],
  ['#contato', 'Contato'],
]

export default function Cabecalho({ tema, alternarTema }) {
  const [aberto, setAberto] = useState(false)
  const escuro = tema === 'dark'

  useEffect(() => {
    if (!aberto) return
    const fechar = (e) => e.key === 'Escape' && setAberto(false)
    addEventListener('keydown', fechar)
    return () => removeEventListener('keydown', fechar)
  }, [aberto])

  return (
    <header className="cabecalho">
      <div className="barra vidro">
        <a className="marca" href="#inicio">{perfil.nome}</a>
        <nav id="menu" className={aberto ? 'menu aberto' : 'menu'} aria-label="Principal">
          {links.map(([href, texto]) => (
            <a key={href} href={href} onClick={() => setAberto(false)}>{texto}</a>
          ))}
        </nav>
        <button
          className="icone"
          type="button"
          onClick={alternarTema}
          aria-label={escuro ? 'Ativar modo claro' : 'Ativar modo noturno'}
          title={escuro ? 'Modo claro' : 'Modo noturno'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {escuro ? (
              <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></>
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
            )}
          </svg>
        </button>
        <button
          className="icone abrir-menu"
          type="button"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={aberto ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>
      </div>
    </header>
  )
}
