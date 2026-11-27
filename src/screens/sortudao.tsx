import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Icon, InfoPage, KV, Placeholder, Row, Screen, Sheet } from '../ui'

export function Sortudao() {
  const nav = useNav()
  const [joined, setJoined] = useState(!!nav.store.sortudao)
  const [rules, setRules] = useState(false)
  const join = () => { nav.setStore({ sortudao: true }); setJoined(true); nav.toast('Você está participando do Sortudão!') }
  return (
    <Screen footer={joined ? <Btn kind="secondary" onClick={() => nav.push('sortudao_resultados')}>Ver resultados anteriores</Btn> : <Btn onClick={join}>Quero participar</Btn>}>
      <AppBar title="Sortudão" />
      <div style={{ margin: '0 16px', height: 200 }}><Placeholder label="mascote Sortudão" style={{ height: '100%', borderRadius: 24 }} /></div>
      <h1 className="display" style={{ paddingTop: 20 }}>{joined ? 'Você está participando!' : 'Concorra a prêmios todo mês'}</h1>
      <p className="sub">{joined ? 'Seu número da sorte para o próximo sorteio:' : 'Pague suas parcelas em dia e ganhe números da sorte.'}</p>
      {joined && (
        <div style={{ display: 'flex', gap: 8, padding: '16px', flexWrap: 'wrap' }}>
          {['04', '17', '23', '38', '51'].map((n) => <span key={n} className="chip on" style={{ height: 44, width: 44, justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>{n}</span>)}
        </div>
      )}
      <div className="list" style={{ marginTop: 8, borderTop: '1px solid var(--border)' }}>
        <Row icon="doc" title="Regulamento" onClick={() => setRules(true)} />
        <Row icon="trophy" title="Resultados anteriores" onClick={() => nav.push('sortudao_resultados')} />
      </div>
      {rules && (
        <Sheet title="Regulamento" onClose={() => setRules(false)} footer={<Btn onClick={() => setRules(false)}>Entendi</Btn>}>
          <p className="sub" style={{ padding: 16 }}>Cada parcela paga em dia gera um número da sorte. Os sorteios acontecem mensalmente, pela Loteria Federal.</p>
        </Sheet>
      )}
    </Screen>
  )
}

export function SortudaoResultados() {
  const items: [string, string, boolean][] = [['Janeiro/2026', '04 · 17 · 23 · 38 · 51', true], ['Dezembro/2025', '09 · 12 · 33 · 40 · 58', false], ['Novembro/2025', '01 · 22 · 29 · 36 · 60', false]]
  return (
    <Screen>
      <AppBar title="Resultados" />
      <div className="list">
        {items.map(([m, n, w]) => (
          <div key={m} className="row">
            <div className="tx"><div className="t">{m}</div><div className="d">{n}</div></div>
            {w ? <Badge tone="green">Você ganhou</Badge> : <Badge>Não contemplado</Badge>}
          </div>
        ))}
      </div>
    </Screen>
  )
}
