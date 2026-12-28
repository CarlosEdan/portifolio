import { useCallback, useEffect, useRef, useState } from 'react'
import { cartoes } from '../dados.js'
import Cartao from './Cartao.jsx'

const inicial = Math.max(0, cartoes.findIndex((p) => p.destaque))

export default function Experiencia() {
  const trilho = useRef(null)
  const [atual, setAtual] = useState(inicial)

  const irPara = useCallback((i, suave = true) => {
    const t = trilho.current
    const item = t?.children[Math.max(0, Math.min(cartoes.length - 1, i))]
    if (!item) return
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
    t.scrollTo({
      left: item.offsetLeft + item.offsetWidth / 2 - t.clientWidth / 2,
      behavior: suave && !calmo ? 'smooth' : 'instant',
    })
  }, [])

  // A distância de cada card até o centro (--d) controla o giro em 3D no CSS.
  useEffect(() => {
    const t = trilho.current
    let quadro = 0
    let ativo = inicial
    const medir = () => {
      quadro = 0
      const centro = t.scrollLeft + t.clientWidth / 2
      let melhor = 0
      let menor = Infinity
      ;[...t.children].forEach((item, i) => {
        const d = (item.offsetLeft + item.offsetWidth / 2 - centro) / item.offsetWidth
        item.style.setProperty('--d', Math.max(-1.6, Math.min(1.6, d)).toFixed(3))
        if (Math.abs(d) < menor) { menor = Math.abs(d); melhor = i }
      })
      ativo = melhor
      setAtual(melhor)
    }
    const agendar = () => { quadro ||= requestAnimationFrame(medir) }
    let largura = 0
    const tamanho = new ResizeObserver(() => {
      if (t.clientWidth === largura) return
      largura = t.clientWidth
      irPara(ativo, false)
      medir()
    })
    tamanho.observe(t)
    t.addEventListener('scroll', agendar, { passive: true })
    return () => {
      cancelAnimationFrame(quadro)
      tamanho.disconnect()
      t.removeEventListener('scroll', agendar)
    }
  }, [irPara])

  const teclas = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    irPara(atual + (e.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <section id="experiencia" className="projetos" aria-labelledby="titulo-experiencia">
      <div className="bolhas" aria-hidden="true"><i /><i /><i /></div>
      <div className="largura projetos-topo">
        <h2 id="titulo-experiencia">Experiência</h2>
        <div className="setas">
          <button className="icone" type="button" aria-label="Card anterior" disabled={atual === 0} onClick={() => irPara(atual - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="icone" type="button" aria-label="Próximo card" disabled={atual === cartoes.length - 1} onClick={() => irPara(atual + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <ul ref={trilho} className="trilho" tabIndex={0} aria-label="Projeto e experiência, use as setas para navegar" onKeyDown={teclas}>
        {cartoes.map((p, i) => (
          <Cartao key={p.titulo} dados={p} ativo={i === atual} aoEscolher={() => irPara(i)} />
        ))}
      </ul>
      <div className="pontos">
        {cartoes.map((p, i) => (
          <button key={p.titulo} type="button" aria-label={`Ir para ${p.titulo}`} aria-current={i === atual ? 'true' : undefined} onClick={() => irPara(i)} />
        ))}
      </div>
    </section>
  )
}
