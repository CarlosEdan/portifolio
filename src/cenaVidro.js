import {
  AmbientLight, Color, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial,
  CanvasTexture, MeshBasicMaterial, NoToneMapping, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Shape,
  SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// O fundo da cena é igual ao --fundo-inicio do CSS, para o desenho não ter borda.
const cores = {
  light: { fundo: '#e9ebeb', vidro: '#ffffff', tinta: '#a9c4c2' },
  dark: { fundo: '#121516', vidro: '#f4fbfa', tinta: '#8fb5b1' },
}

// Contorno arredondado de um traço que passa por dois ou três pontos.
// Os pontos precisam virar sempre para a esquerda (sentido anti-horário).
function traco(pontos, raio) {
  const p = pontos.map(([x, y]) => new Vector2(x, y))
  const forma = new Shape()
  const ida = []
  for (let i = 0; i < p.length - 1; i++) {
    const d = p[i + 1].clone().sub(p[i]).normalize()
    ida.push({ a: p[i], b: p[i + 1], ang: Math.atan2(d.y, d.x) })
  }

  const volta = [...ida].reverse().map(({ a, b, ang }) => ({ a: b, b: a, ang: ang + Math.PI }))
  const lados = [...ida, ...volta]
  lados.forEach((s, i) => {
    const prox = lados[(i + 1) % lados.length]
    let giro = prox.ang - s.ang
    while (giro <= -Math.PI) giro += Math.PI * 2
    while (giro > Math.PI) giro -= Math.PI * 2
    const n = s.ang - Math.PI / 2
    if (giro >= 0 || Math.abs(giro) > 3.1) {
      // canto de fora ou ponta: arco
      forma.absarc(s.b.x, s.b.y, raio, n, n + (Math.abs(giro) > 3.1 ? Math.PI : giro), false)
    } else {
      // canto de dentro: encontro das duas linhas
      const meio = n + giro / 2
      const dist = raio / Math.cos(giro / 2)
      forma.lineTo(s.b.x + Math.cos(meio) * dist, s.b.y + Math.sin(meio) * dist)
    }
  })
  forma.closePath()
  return forma
}

// Desenha a janela do editor. Para mudar o código exibido, edite as linhas.
// Cada trecho é [texto, cor].
function janelaDeCodigo() {
  const c = document.createElement('canvas')
  c.width = 1530
  c.height = 1020
  const x = c.getContext('2d')
  const [claro, suave, destaque, prata] = ['#e6ebeb', '#6f7c7e', '#83bdb6', '#b4c0c1']
  x.fillStyle = '#20282a'
  x.beginPath()
  x.roundRect(4, 4, 1522, 1012, 34)
  x.fill()
  x.strokeStyle = '#465254'
  x.lineWidth = 4
  x.stroke()
  x.fillStyle = '#465254'
  x.fillRect(4, 92, 1522, 3)
  x.font = '500 34px ui-monospace, Consolas, Menlo, monospace'
  x.fillStyle = prata
  x.fillText('Experiencia.jsx', 48, 62)
  const linhas = [
    [['export function ', destaque], ['Experiencia', claro], ['({ lista }) {', prata]],
    [['  return ', destaque], ['(', prata]],
    [['    <section ', claro], ['id', destaque], ['="experiencia">', prata]],
    [['      <h2>', claro], ['Experiência', prata], ['</h2>', claro]],
    [['      {lista.', prata], ['map', destaque], ['((p) => (', prata]],
    [['        <Cartao ', claro], ['key', destaque], ['={p.id} {...p} />', prata]],
    [['      ))}', prata]],
    [['    </section>', claro]],
    [['  )', prata]],
    [['}', prata]],
  ]
  x.font = '500 46px ui-monospace, Consolas, Menlo, monospace'
  linhas.forEach((trechos, i) => {
    const y = 178 + i * 84
    x.fillStyle = suave
    x.fillText(String(i + 1).padStart(2), 40, y)
    let px = 140
    trechos.forEach(([t, cor]) => {
      x.fillStyle = cor
      x.fillText(t, px, y)
      px += x.measureText(t).width
    })
  })
  return c
}

export function criarCena(alvo, temaInicial) {
  const render = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  render.toneMapping = NoToneMapping
  render.setPixelRatio(Math.min(devicePixelRatio, 1.75))
  alvo.appendChild(render.domElement)

  const cena = new Scene()
  const gerador = new PMREMGenerator(render)
  const ambiente = gerador.fromScene(new RoomEnvironment(), 0.03).texture
  cena.environment = ambiente
  cena.background = new Color()
  const camera = new PerspectiveCamera(28, 1, 0.1, 60)
  camera.position.z = 14

  const luz = new DirectionalLight('#ffffff', 1.6)
  luz.position.set(-4, 6, 8)
  cena.add(luz, new AmbientLight('#ffffff', 0.9))

  const vidro = new MeshPhysicalMaterial({
    transmission: 1, thickness: 1.1, roughness: 0.04, ior: 1.32, dispersion: 1.5,
    attenuationDistance: 5, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9,
  })
  const extrusao = { depth: 0.34, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.16, bevelSegments: 10, curveSegments: 24 }
  const grupo = new Group()
  const simbolos = new Group()
  ;[
    [[-1.55, 1.05], [-2.6, 0], [-1.55, -1.05]],
    [[0.42, 1.45], [-0.42, -1.45]],
    [[1.55, -1.05], [2.6, 0], [1.55, 1.05]],
  ].forEach((pontos) => {
    const g = new ExtrudeGeometry(traco(pontos, 0.2), extrusao)
    g.translate(0, 0, -0.17)
    simbolos.add(new Mesh(g, vidro))
  })
  grupo.add(simbolos)

  // Usa alphaTest, e não transparent, porque o vidro só refrata objetos opacos.
  // Janela de código atrás do vidro, que aumenta e distorce o texto.
  const textura = new CanvasTexture(janelaDeCodigo())
  textura.colorSpace = SRGBColorSpace
  textura.anisotropy = render.capabilities.getMaxAnisotropy()
  const janela = new Mesh(
    new PlaneGeometry(5.1, 3.4),
    new MeshBasicMaterial({ map: textura, alphaTest: 0.5 }),
  )
  janela.position.z = -1.1
  grupo.add(janela)
  cena.add(grupo)

  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches
  const ponteiro = { x: 0, y: 0 }
  let visivel = true
  let quadro = 0

  function desenhar(t = 0) {
    const s = t / 1000
    if (!parado) {
      simbolos.rotation.y += (ponteiro.x * 0.5 - 0.22 + Math.sin(s * 0.5) * 0.1 - simbolos.rotation.y) * 0.06
      simbolos.rotation.x += (ponteiro.y * 0.3 + 0.1 - simbolos.rotation.x) * 0.06
      janela.rotation.y = simbolos.rotation.y * 0.45
      janela.rotation.x = simbolos.rotation.x * 0.45
    }
    render.render(cena, camera)
  }
  function ciclo(t) {
    desenhar(t)
    quadro = visivel && !parado ? requestAnimationFrame(ciclo) : 0
  }

  function mudarTema(tema) {
    const c = cores[tema] || cores.light
    cena.background.set(c.fundo)
    vidro.color.set(c.vidro)
    vidro.attenuationColor.set(c.tinta)
    if (!quadro) desenhar()
  }

  function ajustar() {
    const l = alvo.clientWidth
    const a = alvo.clientHeight
    if (!l || !a) return
    render.setSize(l, a)
    camera.aspect = l / a
    camera.updateProjectionMatrix()
    // Posiciona o objeto: à direita em telas largas, acima do texto no celular.
    const alturaMundo = 2 * Math.tan((28 * Math.PI) / 360) * 14
    const px = alturaMundo / a
    const larga = l >= 860
    const centroX = larga ? l * 0.72 : l * 0.5
    // No celular, o objeto ocupa o espaço entre o menu e o texto.
    const topoTexto = alvo.parentElement.querySelector('.inicio-texto')?.offsetTop ?? a * 0.45
    const centroY = larga ? a * 0.52 : (84 + topoTexto) / 2
    grupo.position.set((centroX - l / 2) * px, (a / 2 - centroY) * px, 0)
    const larguraPx = larga ? Math.min(l * 0.46, 760) : Math.min(l * 0.8, Math.max(120, topoTexto - 116) / 0.64)
    grupo.scale.setScalar((larguraPx * px) / 5.9)
    if (!quadro) desenhar()
  }

  const mover = (e) => {
    ponteiro.x = (e.clientX / innerWidth) * 2 - 1
    ponteiro.y = (e.clientY / innerHeight) * 2 - 1
  }
  simbolos.rotation.set(0.1, -0.22, 0)
  mudarTema(temaInicial)
  const medidor = new ResizeObserver(ajustar)
  medidor.observe(alvo)
  // Fora da tela, o 3D para e não gasta bateria.
  const vigia = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting
    if (visivel && !quadro) quadro = requestAnimationFrame(ciclo)
  })
  vigia.observe(alvo)
  addEventListener('pointermove', mover, { passive: true })

  return {
    mudarTema,
    destruir() {
      cancelAnimationFrame(quadro)
      visivel = false
      medidor.disconnect()
      vigia.disconnect()
      removeEventListener('pointermove', mover)
      cena.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      textura.dispose()
      ambiente.dispose()
      gerador.dispose()
      render.dispose()
      render.domElement.remove()
    },
  }
}
