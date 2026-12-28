// Ilustrações usadas quando o card não tem um print (campo "imagem").
const T = ({ x, y, s = 13, b = 600, f = '#1a2021', a, children }) => (
  <text x={x} y={y} fontSize={s} fontWeight={b} fill={f} textAnchor={a}>{children}</text>
)
const Linha = ({ x, y, l, o = 1 }) => <rect x={x} y={y} width={l} height="6" rx="3" fill="#6d8f8c" opacity={o} />
const Certo = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="10" fill="#1f615c" />
    <path d="M-4.500 .5l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

const desenhos = {
  receitas: (
    <>
      <rect x="48" y="20" width="150" height="260" rx="22" fill="#1a2021" />
      <rect x="55" y="27" width="136" height="260" rx="16" fill="#fff" />
      <T x="68" y="54" s={16} b={700}>Receitas</T>
      <rect x="67" y="66" width="112" height="70" rx="9" fill="#c3cccc" />
      <circle cx="123" cy="101" r="25" fill="#fff" />
      <circle cx="123" cy="101" r="16" fill="#1f615c" />
      <Linha x="67" y="148" l="80" />
      <Linha x="67" y="161" l="54" o={0.5} />
      {[0, 1, 2].map((i) => (
        <g key={i}><Certo x={77} y={190 + i * 26} /><Linha x="96" y={187 + i * 26} l={[70, 54, 64][i]} /></g>
      ))}
      <rect x="216" y="76" width="116" height="98" rx="10" fill="#1a2021" />
      <T x="230" y="101" f="#fff">Testes</T>
      {[0, 1].map((i) => (
        <g key={i}><Certo x={240} y={122 + i * 27} /><rect x="258" y={119 + i * 27} width={[56, 44][i]} height="6" rx="3" fill="#9aa8a9" /></g>
      ))}
    </>
  ),
  fiscal: (
    <>
      <rect x="40" y="30" width="280" height="190" rx="12" fill="#fff" />
      <T x="60" y="60" s={15} b={700}>Conferência</T>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${88 + i * 32})`}>
          <path d="M60 -16H176" stroke="#cfd6d6" />
          <Certo x={70} y={0} />
          <Linha x="90" y="-3" l={[78, 60, 84, 52][i]} />
        </g>
      ))}
      {[44, 66, 58, 92].map((h, i) => (
        <rect key={h} x={200 + i * 27} y={198 - h} width="18" height={h} rx="3" fill={i === 3 ? '#1f615c' : '#9aa8a9'} />
      ))}
      <path d="M196 200H306" stroke="#1a2021" strokeWidth="2" />
    </>
  ),
  equipe: (
    <>
      <path d="M180 96V128M78 160V128H282V160M180 128V160" fill="none" stroke="#6d8f8c" strokeWidth="3" />
      {[[180, 62, '#1f615c'], [78, 176, '#6d8f8c'], [180, 176, '#6d8f8c'], [282, 176, '#6d8f8c']].map(([x, y, c]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <circle r="36" fill="#fff" />
          <circle cy="-9" r="10" fill={c} />
          <path d="M-19 19a19 15 0 0 1 38 0Z" fill={c} />
        </g>
      ))}
    </>
  ),
  documentos: (
    <>
      <rect x="130" y="36" width="140" height="180" rx="9" fill="#9aa8a9" transform="rotate(8 200 126)" />
      <rect x="100" y="32" width="146" height="188" rx="9" fill="#fff" />
      <T x="118" y="62" s={15} b={700}>Compras</T>
      {[84, 101, 118, 145, 162].map((y, i) => <Linha key={y} x="118" y={y} l={[108, 92, 104, 84, 60][i]} o={i > 2 ? 0.5 : 1} />)}
      <g transform="translate(236 190) scale(2.300)"><Certo x={0} y={0} /></g>
    </>
  ),
}

export default function Arte({ tipo }) {
  return (
    <svg viewBox="0 0 360 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ background: '#cfd6d6' }}>
      {desenhos[tipo] || desenhos.receitas}
    </svg>
  )
}
