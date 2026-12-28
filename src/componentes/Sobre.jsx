import { habilidades, sobre } from '../dados.js'

export default function Sobre() {
  return (
    <section id="sobre" className="sobre" aria-labelledby="titulo-sobre">
      <div className="largura sobre-grade">
        <div className="sobre-texto">
          <h2 id="titulo-sobre">Sobre mim</h2>
          {sobre.paragrafos.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ol className="trajetoria" aria-label="Trajetória">
          {sobre.trajetoria.map((t) => (
            <li key={t.titulo}>
              <span>{t.periodo}</span>
              <div>
                <h3>{t.titulo}</h3>
                <p>{t.detalhe}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="largura habilidades">
        {habilidades.map((h) => (
          <div key={h.grupo}>
            <h3>{h.grupo}</h3>
            <ul>{h.itens.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
