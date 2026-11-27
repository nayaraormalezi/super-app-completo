import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Field, Icon, InfoPage, KV, MoneyInput, Progress, Row, Screen, Sheet, brl } from '../ui'

const CREDITO = 20000 // base de cálculo do protótipo
const MAX = 10000
const pct = (v: number) => Math.round((v / CREDITO) * 100)

export function Lance() {
  const nav = useNav()
  return (
    <Screen
      footer={
        <>
          <Btn onClick={() => { nav.setStore({ lance: {} }); nav.push('lance_tipo') }}>Simular lance</Btn>
          <Btn kind="text" onClick={() => nav.push('meus_lances')}>Meus lances</Btn>
        </>
      }
    >
      <AppBar title="Lance" />
      <div className="card" style={{ minHeight: 220, gap: 12 }}>
        <div className="ct" style={{ fontSize: 22 }}>Referência da última assembleia</div>
        <KV k="Percentual mínimo" v="25%" />
        <KV k="Percentual máximo" v="35%" />
        <KV k="Percentual médio" v="29%" />
      </div>
    </Screen>
  )
}

export function LanceTipo() {
  const nav = useNav()
  const pick = (tipo: string) => {
    nav.setStore({ lance: { ...(nav.store.lance ?? {}), tipo, valor: tipo === 'Lance fixo' ? CREDITO * 0.2 : 10000 } })
    nav.push('lance_embutido')
  }
  return (
    <Screen>
      <AppBar />
      <Progress step={1} />
      <h1 className="display" style={{ paddingTop: 16 }}>Tipo de lance</h1>
      <div className="list" style={{ marginTop: 16, borderTop: '1px solid var(--border)' }}>
        <Row icon="lock" title="Lance fixo" desc="Oferta de 20% do saldo devedor. A contemplação é definida por sorteio." onClick={() => pick('Lance fixo')} />
        <Row icon="bars" title="Lance livre" desc="Você define o lance, e vence quem tiver o maior percentual." onClick={() => pick('Lance livre')} />
      </div>
      <div style={{ padding: 16 }}>
        <Btn kind="text" block={false} onClick={() => nav.push('lance_info_livre')}>Entenda o lance livre</Btn>
      </div>
    </Screen>
  )
}

export function LanceEmbutido() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const [sim, setSim] = useState<boolean>(l.embutido ?? true)
  const next = () => {
    nav.setStore({ lance: { ...l, embutido: sim } })
    nav.push(l.tipo === 'Lance fixo' ? 'lance_amort' : 'lance_valor')
  }
  return (
    <Screen footer={<Btn onClick={next}>Continuar</Btn>}>
      <AppBar help />
      <Progress step={2} />
      <h1 className="display" style={{ paddingTop: 16 }}>Deseja usar lance embutido?</h1>
      <div className="list" style={{ marginTop: 8 }}>
        <Row title="Sim" desc="Usar parte do crédito para compor o lance." chev={false} right={<span className={`radio ${sim ? 'on' : ''}`} />} onClick={() => setSim(true)} />
        <Row title="Não" desc="Pagar todo o lance com recursos próprios." chev={false} right={<span className={`radio ${!sim ? 'on' : ''}`} />} onClick={() => setSim(false)} />
      </div>
      <div style={{ padding: 16 }}>
        <Btn kind="text" block={false} onClick={() => nav.push('lance_info_embutido')}>Sobre o lance embutido</Btn>
      </div>
    </Screen>
  )
}

export function LanceValor() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const [v, setV] = useState<number>(l.valor ?? 10000)
  const over = v > MAX
  return (
    <Screen footer={<Btn dk disabled={over || v <= 0} onClick={() => { nav.setStore({ lance: { ...l, valor: v } }); nav.push('lance_amort') }}>Continuar</Btn>}>
      <AppBar help />
      <Progress step={3} />
      <h1 className="display" style={{ paddingTop: 16 }}>Qual valor você deseja ofertar?</h1>
      <MoneyInput value={v} onChange={setV} />
      {over ? (
        <div className="hint err" style={{ justifyContent: 'center' }}><Icon n="alert" size={18} /> Valor máximo: {brl(MAX)} equivalente a {pct(MAX)}%</div>
      ) : (
        <div className="hint"><Icon n="info" size={16} /> Corresponde a {pct(v)}%</div>
      )}
    </Screen>
  )
}

export function LanceAmort() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const [t, setT] = useState<'Prazo' | 'Parcela'>(l.amort ?? 'Prazo')
  return (
    <Screen footer={<Btn dk onClick={() => { nav.setStore({ lance: { ...l, amort: t } }); nav.push('lance_recursos') }}>Continuar</Btn>}>
      <AppBar />
      <Progress step={4} />
      <h1 className="display" style={{ paddingTop: 16 }}>Simulação da amortização</h1>
      <div className="card" style={{ margin: '16px', padding: 16, position: 'relative', gap: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
          <div><b className="small">Prazo atual</b><div style={{ paddingTop: 4 }}>128 meses</div></div>
          <div style={{ textAlign: 'right' }}><b className="small">Parcela atual</b><div style={{ paddingTop: 4 }}>R$ 1200,00</div></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 16 }}>
          <div><b className="small">Prazo atualizado</b><div style={{ paddingTop: 4, fontWeight: 700 }}>{t === 'Prazo' ? '81 meses' : '128 meses'}</div></div>
          <div style={{ textAlign: 'right' }}><b className="small">Parcela atualizada</b><div style={{ paddingTop: 4, fontWeight: 700 }}>{t === 'Prazo' ? 'R$ 980,00' : 'R$ 760,00'}</div></div>
        </div>
      </div>
      <div className="list">
        <Row icon="clock" title="Reduzir prazo" desc="Pagar o meu consórcio mais rápido" check={t === 'Prazo'} onClick={() => setT('Prazo')} />
        <Row icon="cash" title="Reduzir parcela" desc="Pagar uma parcela menor" check={t === 'Parcela'} onClick={() => setT('Parcela')} />
      </div>
    </Screen>
  )
}

export function LanceRecursos() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const total: number = l.valor ?? 10000
  const [own, setOwn] = useState<number>(l.embutido === false ? total : Math.min(8000, total))
  const [sheet, setSheet] = useState(false)
  const emb = Math.max(0, total - own)
  return (
    <Screen footer={<Btn dk onClick={() => { nav.setStore({ lance: { ...l, own, emb } }); nav.push('lance_resumo') }}>Continuar</Btn>}>
      <AppBar help />
      <Progress step={5} />
      <h1 className="display" style={{ paddingTop: 16 }}>Como será pago o lance?</h1>
      <div className="card tight" style={{ marginTop: 12 }}>
        <Field label="Valor do lance">{brl(total)}</Field>
        <Field label="Recursos próprios">{brl(own)}</Field>
        <Field label="Lance embutido">{brl(emb)}</Field>
      </div>
      <div style={{ padding: 16 }}>
        <Btn kind="secondary" onClick={() => setSheet(true)}>Editar recursos próprios</Btn>
      </div>
      {sheet && <RecursoSheet total={total} own={own} l={l} onClose={() => setSheet(false)} onSave={(v) => { setOwn(v); setSheet(false) }} />}
    </Screen>
  )
}
function RecursoSheet({ total, own, onClose, onSave }: { total: number; own: number; l: any; onClose: () => void; onSave: (v: number) => void }) {
  const [v, setV] = useState(own)
  return (
    <Sheet title="Recurso próprio" onClose={onClose} footer={<Btn disabled={v > total || v < 0} onClick={() => onSave(v)}>Continuar</Btn>}>
      <p className="sub" style={{ padding: '16px' }}>Defina quanto você deseja pagar em recursos próprios</p>
      <MoneyInput value={v} onChange={setV} />
      <div className="hint" style={{ paddingBottom: 16 }}><Icon n="info" size={16} /> Corresponde ao percentual de {pct(v)}%</div>
    </Sheet>
  )
}

export function LanceResumo() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const prazo = l.amort === 'Parcela'
  return (
    <Screen footer={<Btn onClick={() => nav.replace('lance_sucesso')}>Confirmar</Btn>}>
      <AppBar title="Resumo do lance" />
      <div className="sub" style={{ fontWeight: 500 }}>Crédito disponível em caso de contemplação</div>
      <div className="big-amount" style={{ padding: '4px 16px 12px' }}><small>R$</small> {(l.valor ?? 10000).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      <div className="card tight">
        <Field label="Modalidade do lance">{l.tipo ?? 'Lance livre'}</Field>
        <Field label="Valor do lance">{brl(l.valor ?? 10000)}</Field>
        <Field label="Percentual do lance">{pct(l.valor ?? 10000)}</Field>
        <Field label="Tipo de amortização">{l.amort ?? 'Prazo'}</Field>
        <Field label="Pagamento recursos próprios">{brl(l.own ?? 8000)}</Field>
        <Field label="Pagamento lance embutido">{brl(l.emb ?? 2000)}</Field>
      </div>
      <h2 className="sec" style={{ paddingTop: 24 }}>Amortização em caso de contemplação</h2>
      <div className="list" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="row" style={{ display: 'block' }}><div className="d">Prazo</div><div className="t">{prazo ? '128 parcelas' : '81 parcelas'}</div></div>
        <div className="row" style={{ display: 'block' }}><div className="d">Parcelas</div><div className="t">{prazo ? 'R$ 760,00' : 'R$ 980,00'}</div></div>
      </div>
    </Screen>
  )
}

export function LanceSucesso() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  return (
    <Screen
      footer={undefined}
    >
      <AppBar onClose />
      <div className="hero-badge"><Icon n="check" size={64} /></div>
      <h1 className="display" style={{ textAlign: 'center', padding: '0 16px 16px' }}>Lance ofertado com sucesso</h1>
      <div className="card tight">
        <Field label="Número de registro">1234567</Field>
        <Field label="Modalidade do lance">{l.tipo ?? 'Lance livre'}</Field>
      </div>
      <div className="shortcuts" style={{ paddingTop: 24 }}>
        <button className="shortcut" onClick={() => nav.toast('Comprovante compartilhado (protótipo)')}><span className="circle"><Icon n="doc" /></span>Compartilhar comprovante</button>
        <button className="shortcut" onClick={() => nav.replace('meus_lances')}><span className="circle"><Icon n="bars" /></span>Ir para meus lances</button>
      </div>
    </Screen>
  )
}

export function MeusLances() {
  const items = [['1234567', '22/02/2026', 'Lance livre', 'Ofertado'], ['1198822', '22/01/2026', 'Lance fixo', 'Não contemplado'], ['1100450', '22/12/2025', 'Lance livre', 'Não contemplado']]
  return (
    <Screen>
      <AppBar title="Meus lances" />
      <div className="list">
        {items.map(([n, d, t, s]) => (
          <div key={n} className="row">
            <div className="tx"><div className="d">Lance - {n}</div><div className="t">{d}</div><div className="d">{t}</div></div>
            <Badge tone={s === 'Ofertado' ? undefined : 'red'}>{s}</Badge>
          </div>
        ))}
      </div>
    </Screen>
  )
}

export const LanceInfoLivre = () => (
  <InfoPage title="Lance livre">
    <p>Você define o valor do seu lance, respeitando o percentual máximo permitido para o grupo.</p>
    <p>A contemplação será destinada ao participante que ofertar o maior percentual em relação ao valor do crédito atualizado.</p>
    <p>Em caso de empate, o desempate é realizado por sorteio.</p>
  </InfoPage>
)
export const LanceInfoEmbutido = () => (
  <InfoPage title="Sobre o lance embutido">
    <p>Você pode usar parte do valor da sua carta de crédito para aumentar o valor do lance, sem precisar pagar tudo com recursos próprios.</p>
    <p>O valor utilizado será descontado do crédito disponível após a contemplação.</p>
  </InfoPage>
)
