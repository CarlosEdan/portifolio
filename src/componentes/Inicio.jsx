import { useEffect, useRef, useState } from 'react'
import { perfil } from '../dados.js'

export default function Inicio({ tema }) {
  const alvo = useRef(null)
  const cena = useRef(null)
  const [pronta, setPronta] = useState(false)

  // O 3D é baixado depois do texto. Sem WebGL, a ilustração em SVG continua no lugar.
  useEffect(() => {
    let cancelado = false
    import('../cenaVidro.js')
      .then(({ criarCena }) => {
        if (cancelado) return
        cena.current = criarCena(alvo.current, document.documentElement.dataset.theme)
        setPronta(true)
      })
      .catch(() => {})
    return () => {
      cancelado = true
      cena.current?.destruir()
      cena.current = null
    }
  }, [])

  useEffect(() => cena.current?.mudarTema(tema), [tema])

  return (
    <section id="inicio" className="inicio">
      <div ref={alvo} className="cena" aria-hidden="true">
        {!pronta && (
          <svg className="cena-reserva" viewBox="0 0 400 300">
            <rect x="70" y="50" width="260" height="200" rx="10" fill="#20292a" />
            <path d="M130 90 60 150l70 60M270 90l70 60-70 60M225 70l-50 160" />
          </svg>
        )}
      </div>
      <div className="largura inicio-texto">
        <h1>{perfil.nome}</h1>
        <p className="cargo">{perfil.cargo}</p>
        <p className="resumo">{perfil.resumo}</p>
        <div className="acoes">
          <a className="botao" href="#experiencia">Ver experiência</a>
          {perfil.curriculo ? (
            <a className="botao claro" href={perfil.curriculo} download>Baixar currículo</a>
          ) : (
            <a className="botao claro" href="#contato">Falar comigo</a>
          )}
        </div>
        <p className="disponivel">{perfil.disponibilidade}</p>
      </div>
    </section>
  )
}
