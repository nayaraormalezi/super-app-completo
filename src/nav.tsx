import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

export type Params = Record<string, any>
export type CotaStatus = 'nao' | 'contemplada' | 'flex'
type Entry = { id: string; params: Params }

export interface Nav {
  current: Entry
  push: (id: string, params?: Params) => void
  replace: (id: string, params?: Params) => void
  back: () => void
  /** limpa a pilha e vai para a tela */
  reset: (id: string, params?: Params) => void
  /** volta até a tela com esse id (se existir na pilha) */
  popTo: (id: string) => void
  toast: (msg: string) => void
  cota: CotaStatus
  setCota: (c: CotaStatus) => void
  toastMsg: string | null
  store: Record<string, any>
  setStore: (patch: Record<string, any>) => void
}

const Ctx = createContext<Nav>(null as unknown as Nav)
export const useNav = () => useContext(Ctx)

const START = 'welcome'

function fromHash(): Entry {
  const h = window.location.hash.replace(/^#\/?/, '')
  return { id: h || START, params: {} }
}

export function NavProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Entry[]>([fromHash()])
  const [cota, setCota] = useState<CotaStatus>('nao')
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [store, setStoreState] = useState<Record<string, any>>({})
  const timer = useRef<number>()

  const current = stack[stack.length - 1]

  useEffect(() => {
    const h = `#/${current.id}`
    if (window.location.hash !== h) window.history.replaceState(null, '', h)
  }, [current.id])

  const toast = useCallback((m: string) => {
    setToastMsg(m)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToastMsg(null), 2200)
  }, [])

  const nav = useMemo<Nav>(
    () => ({
      current,
      push: (id, params = {}) => setStack((s) => [...s, { id, params }]),
      replace: (id, params = {}) => setStack((s) => [...s.slice(0, -1), { id, params }]),
      back: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)),
      reset: (id, params = {}) => setStack([{ id, params }]),
      popTo: (id) =>
        setStack((s) => {
          const i = s.map((e) => e.id).lastIndexOf(id)
          return i >= 0 ? s.slice(0, i + 1) : s
        }),
      toast,
      cota,
      setCota,
      toastMsg,
      store,
      setStore: (p) => setStoreState((o) => ({ ...o, ...p })),
    }),
    [current, cota, toast, toastMsg, store],
  )

  return <Ctx.Provider value={nav}>{children}</Ctx.Provider>
}
