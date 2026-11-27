import { CotaStatus, NavProvider, useNav } from './nav'
import { SCREENS } from './registry'

function Phone() {
  const nav = useNav()
  const def = SCREENS[nav.current.id] ?? SCREENS.welcome
  return (
    <div className="phone">
      <div key={nav.current.id + JSON.stringify(nav.current.params).length} style={{ display: 'contents' }}>{def.el()}</div>
      {nav.toastMsg && <div className="toast" role="status">{nav.toastMsg}</div>}
    </div>
  )
}

function Map() {
  const nav = useNav()
  const groups = [...new Set(Object.values(SCREENS).map((s) => s.group))]
  const cotas: [CotaStatus, string][] = [['nao', 'Não contemplada'], ['contemplada', 'Contemplada'], ['flex', 'Plano flex']]
  return (
    <aside className="map">
      <h2>Mapa de telas</h2>
      <p>Navegue pelo protótipo ou salte direto para qualquer tela.</p>
      <h3>Estado da cota</h3>
      <div className="seg">
        {cotas.map(([k, l]) => <button key={k} className={nav.cota === k ? 'on' : ''} onClick={() => nav.setCota(k)}>{l}</button>)}
      </div>
      {groups.map((g) => (
        <div key={g}>
          <h3>{g}</h3>
          {Object.entries(SCREENS).filter(([, s]) => s.group === g).map(([id, s]) => (
            <button key={id} className={nav.current.id === id ? 'on' : ''} onClick={() => nav.reset(id)}>{s.label}</button>
          ))}
        </div>
      ))}
    </aside>
  )
}

export default function App() {
  return (
    <NavProvider>
      <div className="stage">
        <Phone />
        <Map />
      </div>
    </NavProvider>
  )
}
