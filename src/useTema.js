import { useCallback, useEffect, useState } from 'react'

const raiz = document.documentElement

// O tema fica em <html data-theme="light|dark">. A escolha da pessoa é
// lembrada; sem escolha, o site abre no escuro.
export function useTema() {
  const [tema, setTema] = useState(raiz.dataset.theme === 'dark' ? 'dark' : 'light')

  useEffect(() => {
    raiz.dataset.theme = tema
  }, [tema])

  const alternar = useCallback(() => {
    const novo = tema === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('tema', novo) } catch { /* navegação privada */ }
    setTema(novo)
  }, [tema])

  return [tema, alternar]
}
