import { useState } from 'react'
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub'
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope'
import { perfil } from '../dados.js'

// Os logos vêm do pacote Font Awesome; aqui só desenhamos o SVG.
function Logo({ icone }) {
  const [largura, altura, , , desenho] = icone.icon
  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} aria-hidden="true">
      <path d={desenho} />
    </svg>
  )
}

const redes = [
  { nome: 'E-mail', icone: faEnvelope, href: perfil.email && `mailto:${perfil.email}` },
  { nome: 'LinkedIn', icone: faLinkedinIn, href: perfil.linkedin },
  { nome: 'GitHub', icone: faGithub, href: perfil.github },
  { nome: 'WhatsApp', icone: faWhatsapp, href: perfil.whatsapp && `https://wa.me/${perfil.whatsapp}` },
].filter((r) => r.href)

export default function Contato() {
  const [aviso, setAviso] = useState('')

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setAviso('E-mail copiado')
    } catch {
      setAviso('Não deu para copiar. Selecione o e-mail e copie manualmente.')
    }
    setTimeout(() => setAviso(''), 4000)
  }

  return (
    <section id="contato" className="contato" aria-labelledby="titulo-contato">
      <div className="largura">
        <div className="balao">
          <h2 id="titulo-contato">Vamos conversar?</h2>
          <p className="balao-texto">Escolha por onde prefere falar comigo.</p>
          <ul className="redes">
            {redes.map((r) => (
              <li key={r.nome}>
                <a href={r.href} {...(r.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                  <span className="logo"><Logo icone={r.icone} /></span>
                  {r.nome}
                </a>
              </li>
            ))}
          </ul>
          <p className="balao-email">
            <span>{perfil.email}</span>
            <button type="button" onClick={copiar}>Copiar</button>
          </p>
          <p className="aviso" role="status">{aviso}</p>
        </div>
        <p className="assinatura">
          <strong>{perfil.nomeCompleto}</strong>
          {perfil.cidade}
        </p>
        <footer>
          <span>© {new Date().getFullYear()} {perfil.nome}</span>
          <a href="#inicio">Voltar ao topo</a>
        </footer>
      </div>
    </section>
  )
}
