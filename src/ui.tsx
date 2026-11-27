import { ReactNode, useState } from 'react'
import { useNav } from './nav'

/* ---------------- Icons (inline SVG, stroke style) ---------------- */
const P: Record<string, ReactNode> = {
  back: <path d="M19 12H5m6-6-6 6 6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  chevR: <path d="m9 6 6 6-6 6" />,
  chevD: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  dollar: <path d="M12 3v18M16 7.5c0-1.5-1.8-2.5-4-2.5s-4 1-4 2.5S9.8 10 12 10.5s4 1.2 4 3S14.2 17 12 17s-4-1-4-2.5" />,
  chart: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 17v-5M12 17V8M16 17v-3" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  bars: <path d="M4 20v-5h4v5M10 20V9h4v11M16 20V4h4v16" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  filter: <path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z" />,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="2" /><rect x="17" y="14" width="4" height="6" rx="2" /></>,
  swap: <path d="M8 4v16M4 8l4-4 4 4M16 20V4m-4 12 4 4 4-4" />,
  hand: <><path d="M3 15h4l5 2 7-2a2 2 0 0 0-2-3l-4 .5" /><rect x="12" y="5" width="9" height="6" rx="1" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  doc: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h7M9 16h7M9 8h3" /></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>,
  swapv: <path d="M7 4v16M3 8l4-4 4 4M17 20V4m-4 12 4 4 4-4" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cash: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5" /></>,
  alert: <><path d="M9 3h6l6 6v6l-6 6H9l-6-6V9l6-6Z" /><path d="M12 8v5M12 16h.01" /></>,
  chat: <path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  home: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>,
  car: <><path d="M5 16V11l2-5h10l2 5v5" /><rect x="3" y="16" width="18" height="3" rx="1" /><path d="M7 13h.01M17 13h.01" /></>,
  truck: <><rect x="2" y="6" width="12" height="10" rx="1" /><path d="M14 9h4l4 4v3h-8" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v12H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.5" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" /></>,
  download: <path d="M12 4v11m-4-4 4 4 4-4M5 20h14" />,
  gift: <><rect x="3" y="9" width="18" height="12" rx="1" /><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s4 1 6 1Zm0 0c2-4 6-4 6-1s-4 1-6 1Z" /></>,
  ticket: <><path d="M3 8a2 2 0 0 0 0 8v3h18v-3a2 2 0 0 1 0-8V5H3Z" /><path d="M12 5v14" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0Z" /><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" />,
  verified: <><path d="M12 3l2.5 1.5 3-.2 1.2 2.8 2.6 1.6-.7 3 .7 3-2.6 1.6-1.2 2.8-3-.2L12 21l-2.5-1.5-3 .2-1.2-2.8L2.7 15l.7-3-.7-3 2.6-1.6 1.2-2.8 3 .2Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  money: <><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10v4M18 10v4" /><circle cx="12" cy="12" r="2.5" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  barcode: <path d="M4 5v14M8 5v14M12 5v14M16 5v14M20 5v14" />,
  export: <path d="M12 15V4m-4 4 4-4 4 4M5 13v6h14v-6" />,
  thumbUp: <path d="M7 11v9H4v-9h3Zm0 0 4-7a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7" />,
  thumbDown: <path d="M7 13V4H4v9h3Zm0 0 4 7a2 2 0 0 0 2-2v-4h5a2 2 0 0 0 2-2.3l-1.2-6A2 2 0 0 0 16.8 4H7" />,
  clover: <path d="M12 12c-3-3-3-7 0-7s3 4 0 7Zm0 0c3-3 7-3 7 0s-4 3-7 0Zm0 0c3 3 3 7 0 7s-3-4 0-7Zm0 0c-3 3-7 3-7 0s4-3 7 0Z" />,
  clipCheck: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 13l2 2 4-4" /></>,
  docSearch: <><path d="M4 6h12v8" /><path d="M4 6v10h7" /><circle cx="16" cy="16" r="3" /><path d="m18.5 18.5 2 2" /></>,
  key: <><circle cx="6" cy="12" r="3" /><path d="M9 12h12M17 12v3M20 12v2" /></>,
  laptop: <><rect x="5" y="5" width="14" height="10" rx="1" /><path d="M3 19h18" /></>,
  mobile: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
  redo: <path d="M4 18v-4a4 4 0 0 1 4-4h12m-4-4 4 4-4 4" />,
  sort: <path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4M5 12h14" />,
  award: <><path d="M12 3v4M9 7h6l-1 4h-4Z" /><path d="M6 21v-6h4v6M10 21v-9h4v9M14 21v-4h4v4M4 21h16" /></>,
  caret: <path d="M7 10l5 5 5-5Z" fill="currentColor" />,
  collapse: <path d="m7 4 5 5 5-5M7 20l5-5 5 5" />,
  chevU: <path d="m6 15 6-6 6 6" />,
  cardswap: <><path d="M14 6H6a2 2 0 0 0-2 2v6" /><path d="m11 3 3 3-3 3" /><rect x="10" y="12" width="10" height="8" rx="1" /></>,
  calendarPlus: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" /></>,
  trend: <path d="m4 18 6-6 4 4 6-8m-5 0h5v5" />,
  percent: <><path d="M19 5 5 19" /><circle cx="7" cy="7" r="2.5" /><circle cx="17" cy="17" r="2.5" /></>,
  pencil: <path d="M4 20h4L19 9l-4-4L4 16v4Zm10-14 4 4M4 22h16" />,
  pix: <path d="m12 3 4 4-4 4-4-4 4-4Zm0 10 4 4-4 4-4-4 4-4Zm-9-1 3-3m12 0 3 3-3 3M6 15l-3-3" />,
}
export function Icon({ n, size = 24, color }: { n: string; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={color ? { color } : undefined} aria-hidden>
      {P[n] ?? P.info}
    </svg>
  )
}

/* ---------------- Screen chrome ---------------- */
export function Screen({ children, footer, bare }: { children: ReactNode; footer?: ReactNode; bare?: boolean }) {
  return (
    <>
      {!bare && (
        <div className="statusbar">
          <span>9:30</span>
          <span className="sig">▾ ◢ ▮</span>
        </div>
      )}
      <div className="scroll">{children}</div>
      {footer && <div className="footer">{footer}</div>}
      <div className="homebar"><i /></div>
    </>
  )
}

export function AppBar({ title, onClose, right, help, back = true }: { title?: string; onClose?: boolean; right?: ReactNode; help?: boolean; back?: boolean }) {
  const nav = useNav()
  return (
    <div className="appbar">
      {back && (
        <button className="iconbtn" aria-label={onClose ? 'Fechar' : 'Voltar'} onClick={() => nav.back()}>
          <Icon n={onClose ? 'close' : 'back'} />
        </button>
      )}
      <div className="title">{title}</div>
      {right}
      {help && (
        <button className="iconbtn" aria-label="Ajuda" onClick={() => nav.toast('Ajuda contextual (protótipo)')}>
          <Icon n="help" />
        </button>
      )}
    </div>
  )
}

export function Progress({ step, total = 5, label = 'de' }: { step: number; total?: number; label?: string }) {
  return (
    <>
      <div className="step">{label === 'Etapa' ? `Etapa ${step} de ${total}` : `${step} de ${total}`}</div>
      <div className="progress"><i style={{ width: `${(step / total) * 100}%` }} /></div>
    </>
  )
}

export function Btn({ kind = 'primary', children, onClick, block = true, dk, disabled, sm }: { kind?: 'primary' | 'secondary' | 'text'; children: ReactNode; onClick?: () => void; block?: boolean; dk?: boolean; disabled?: boolean; sm?: boolean }) {
  return (
    <button className={`btn ${kind} ${block ? 'block' : ''} ${dk ? 'dk' : ''} ${sm ? 'sm' : ''}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export function Row({ icon, title, desc, onClick, chev = true, right, check }: { icon?: string; title: string; desc?: string; onClick?: () => void; chev?: boolean; right?: ReactNode; check?: boolean }) {
  return (
    <button className="row" onClick={onClick}>
      {icon && <span className="ico"><Icon n={icon} /></span>}
      <span className="tx">
        <div className="t">{title}</div>
        {desc && <div className="d">{desc}</div>}
      </span>
      {right}
      {check && <span className="chev"><Icon n="check" /></span>}
      {chev && !check && <span className="chev"><Icon n="chevR" size={20} /></span>}
    </button>
  )
}

export function KV({ k, v, link, info }: { k: string; v: ReactNode; link?: boolean; info?: () => void }) {
  return (
    <div className="kv">
      <span>{k}</span>
      <b className={link ? 'link' : ''} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {v}
        {info && <button className="iconbtn" style={{ width: 24, height: 24, color: 'var(--primary)' }} onClick={info} aria-label="Mais informações"><Icon n="info" size={22} /></button>}
      </b>
    </div>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fld">
      <div className="l">{label}</div>
      <div className="v">{children}</div>
    </div>
  )
}

export const Badge = ({ children, tone }: { children: ReactNode; tone?: 'red' | 'green' }) => <span className={`badge ${tone ?? ''}`}>{children}</span>
export const Placeholder = ({ label = 'img', style }: { label?: string; style?: React.CSSProperties }) => <div className="ph" style={style}>▨ {label}</div>
export const Dots = () => <div className="dots"><i /><i /><i /></div>

export function Sheet({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet-wrap" onClick={(e) => e.stopPropagation()}>
        <div className="sheet">
          <div className="hd">
            <h3>{title}</h3>
            <button className="iconbtn" onClick={onClose} aria-label="Fechar"><Icon n="close" /></button>
          </div>
          {children}
          {footer && <div className="footer plain">{footer}</div>}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Money helpers ---------------- */
export const brl = (n: number) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const parseBRL = (s: string) => Number(s.replace(/\D/g, '')) / 100

export function MoneyInput({ value, onChange, dark }: { value: number; onChange: (n: number) => void; dark?: boolean }) {
  return (
    <div className={`bigvalue ${dark ? 'dark' : ''}`}>
      <span className="cur">R$</span>
      <input
        inputMode="numeric"
        value={value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        onChange={(e) => onChange(parseBRL(e.target.value))}
        aria-label="Valor"
      />
    </div>
  )
}

export function useFlag(initial = false): [boolean, () => void, () => void] {
  const [v, set] = useState(initial)
  return [v, () => set(true), () => set(false)]
}

/** Info page (Título + texto rico + botão Voltar opcional) */
export function InfoPage({ title, children, close = true, cta, share }: { title: string; children: ReactNode; close?: boolean; cta?: ReactNode; share?: boolean }) {
  const nav = useNav()
  return (
    <Screen footer={cta}>
      <AppBar onClose={close} right={share ? <button className="iconbtn" aria-label="Compartilhar" onClick={() => nav.toast('Compartilhar (protótipo)')}><Icon n="export" /></button> : undefined} />
      <h1 className="display" style={{ paddingBottom: 12 }}>{title}</h1>
      <div className="richtext">{children}</div>
    </Screen>
  )
}

export function Dialog({ title, text, onCancel, onConfirm, confirm = 'Confirmar', cancel = 'Cancelar' }: { title: string; text: string; onCancel: () => void; onConfirm: () => void; confirm?: string; cancel?: string }) {
  return (
    <div className="dialog-scrim" onClick={onCancel}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>{text}</p>
        <div className="da">
          <button className="btn text" onClick={onCancel}>{cancel}</button>
          <button className="btn primary" onClick={onConfirm}>{confirm}</button>
        </div>
      </div>
    </div>
  )
}

export function Seg<T extends string>({ value, onChange, options, three }: { value: T; onChange: (v: T) => void; options: [T, string][]; three?: boolean }) {
  return (
    <div className={three ? 'seg3' : 'seg2'}>
      {options.map(([k, l]) => <button key={k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>{l}</button>)}
    </div>
  )
}

export function Feedback() {
  const nav = useNav()
  return (
    <>
      <div style={{ padding: '16px 16px 0', fontWeight: 700 }}>Essas informações foram úteis?</div>
      <div className="fb">
        <button onClick={() => nav.toast('Obrigado pelo retorno!')}><Icon n="thumbUp" size={20} /> Sim</button>
        <button onClick={() => nav.toast('Obrigado pelo retorno!')}><Icon n="thumbDown" size={20} /> Não</button>
      </div>
    </>
  )
}
