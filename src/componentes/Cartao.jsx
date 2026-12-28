import { useRef } from 'react'
import Arte from './Arte.jsx'

export default function Cartao({ dados: p, ativo, aoEscolher }) {
  const cartao = useRef(null)

  // O card inclina na direção do mouse (no toque, não).
  const inclinar = (e) => {
    if (e.pointerType !== 'mouse' || !ativo) return
    const r = e.currentTarget.getBoundingClientRect()
    cartao.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    cartao.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const soltar = () => {
    cartao.current.style.setProperty('--mx', 0)
    cartao.current.style.setProperty('--my', 0)
  }

  return (
    <li className="vaga" onPointerMove={inclinar} onPointerLeave={soltar} onClick={ativo ? undefined : aoEscolher}>
      <article ref={cartao} className="cartao">
        <div className="placa" aria-hidden="true" />
        <div className="cartao-dentro">
          <div className="tela">
            {p.imagem ? <img src={p.imagem} alt={`Tela de ${p.titulo}`} loading="lazy" /> : <Arte tipo={p.arte} />}
          </div>
          <div>
            <h3>{p.titulo}</h3>
            <p className="periodo">{p.periodo}</p>
          </div>
          <p>{p.descricao}</p>
          <p className="aprendi"><strong>{p.rotulo}:</strong> {p.aprendizado}</p>
          <ul className="tecnologias" aria-label="Temas">
            {p.etiquetas.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {(p.demo || p.codigo) && (
            <div className="cartao-links">
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Abrir projeto</a>}
              {p.codigo && <a href={p.codigo} target="_blank" rel="noreferrer">Ver código</a>}
            </div>
          )}
        </div>
      </article>
    </li>
  )
}
