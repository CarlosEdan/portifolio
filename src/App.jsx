import { useTema } from './useTema.js'
import Cabecalho from './componentes/Cabecalho.jsx'
import Inicio from './componentes/Inicio.jsx'
import Experiencia from './componentes/Experiencia.jsx'
import Sobre from './componentes/Sobre.jsx'
import Contato from './componentes/Contato.jsx'

export default function App() {
  const [tema, alternarTema] = useTema()
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho tema={tema} alternarTema={alternarTema} />
      <main id="conteudo">
        <Inicio tema={tema} />
        <Experiencia />
        <Sobre />
        <Contato />
      </main>
    </>
  )
}
