import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Field, Icon, InfoPage, KV, MoneyInput, Progress, Row, Screen, Sheet, brl } from '../ui'

const BASE: Record<string, number> = { 'Lance livre': 20000, 'Lance fixo': 50000 }
const MAXP: Record<string, number> = { 'Lance livre': 50, 'Lance fixo': 20 }

export function Lance() {
  const nav = useNav()
  return (
    <Screen footer={<><Btn onClick={() => { nav.setStore({ lance: {} }); nav.push('lance_tipo') }}>Simular lance</Btn><Btn kind="text" onClick={() => nav.push('meus_lances')}>Meus lances</Btn></>}>
      <AppBar title="Lance" />
      <div className="cotacard" style={{ margin: '12px 16px', minHeight: 276 }}>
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
  const pick = (tipo: string) => { nav.setStore({ lance: { tipo } }); nav.push('lance_modo') }
  return (
    <Screen>
      <AppBar />
      <Progress step={1} />
      <h1 className="display" style={{ paddingTop: 16 }}>Tipo de lance</h1>
      <div className="list" style={{ marginTop: 16 }}>
        <Row icon="lock" title="Lance fixo" desc="Oferta de 20% do saldo devedor. A contemplação é definida por sorteio." chev={false} onClick={() => pick('Lance fixo')} />
        <Row icon="bars" title="Lance livre" desc="Você define o lance, e vence quem tiver o maior percentual." chev={false} onClick={() => pick('Lance livre')} />
      </div>
    </Screen>
  )
}

export function LanceModo() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const go = (modo: 'valor' | 'pct') => { nav.setStore({ lance: { ...l, modo } }); nav.push('lance_valor') }
  return (
    <Screen>
      <AppBar />
      <Progress step={2} />
      <h1 className="display" style={{ paddingTop: 16 }}>Como deseja ofertar?</h1>
      <div className="list" style={{ marginTop: 16 }}>
        <Row icon="dollar" title="Valor (R$)" desc="Decida qual será o valor do seu lance em reais." chev={false} onClick={() => go('valor')} />
        <Row icon="percent" title="Percentual (%)" desc="Defina como vai pagar seu lance em porcentagens." chev={false} onClick={() => go('pct')} />
      </div>
    </Screen>
  )
}

export function LanceValor() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const tipo: string = l.tipo ?? 'Lance livre'
  const base = BASE[tipo], maxP = MAXP[tipo], maxV = (base * maxP) / 100
  const pctMode = l.modo === 'pct'
  const [v, setV] = useState<number>(10000)
  const [p, setP] = useState<number>(maxP)
  const valor = pctMode ? (base * p) / 100 : v
  const pc = pctMode ? p : Math.round((v / base) * 100)
  const over = pctMode ? p > maxP : v > maxV
  const help = () => nav.push(tipo === 'Lance fixo' ? 'lance_info_fixo' : 'lance_info_livre')
  return (
    <Screen footer={<Btn dk disabled={over || valor <= 0} onClick={() => { nav.setStore({ lance: { ...l, valor, pct: pc } }); nav.push('lance_amort') }}>Continuar</Btn>}>
      <AppBar help={false} right={<button className="iconbtn" aria-label="Ajuda" onClick={help}><Icon n="help" /></button>} />
      <Progress step={3} total={pctMode ? 4 : 5} />
      <h1 className="display" style={{ paddingTop: 16 }}>{pctMode ? 'Qual percentual você deseja ofertar?' : 'Qual valor você deseja ofertar?'}</h1>
      {pctMode ? (
        <div className="bigvalue" style={{ alignItems: 'center' }}>
          <input inputMode="numeric" value={p} onChange={(e) => setP(Number(e.target.value.replace(/\D/g, '')) || 0)} aria-label="Percentual" style={{ textAlign: 'right', maxWidth: 90, color: over ? 'var(--text)' : '#5a6670' }} />
          <span style={{ fontSize: 52, fontWeight: 500 }}>%</span>
        </div>
      ) : <MoneyInput value={v} onChange={setV} />}
      {over ? (
        <div className="hint err" style={{ justifyContent: 'center', textAlign: 'center' }}><Icon n="alert" size={18} /> {pctMode ? `Percentual máximo: ${maxP}% equivalente a ${brl(maxV)}` : `Valor máximo: ${brl(maxV)} equivalente a ${maxP}%`}</div>
      ) : (
        <div className="hint"><Icon n="info" size={16} /> {pctMode ? `Corresponde a ${brl(10000)}` : `Corresponde a ${pc}%`}</div>
      )}
    </Screen>
  )
}

export function LanceAmort() {
  const nav = useNav()
  const l = nav.store.lance ?? {}
  const [t, setT] = useState<'Prazo' | 'Parcela'>(l.amort ?? 'Prazo')
  const [sheet, setSheet] = useState(false)
  const total: number = l.valor ?? 10000
  return (
    <Screen footer={<Btn dk onClick={() => setSheet(true)}>Continuar</Btn>}>
      <AppBar />
      <Progress step={l.modo === 'pct' ? 4 : 4} total={l.modo === 'pct' ? 4 : 5} />
      <h1 className="display" style={{ paddingTop: 16 }}>Simulação da amortização</h1>
      <div className="cotacard" style={{ margin: 16, padding: 16, gap: 0, position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
          <div><b className="small" style={{ color: 'var(--text-2)' }}>Prazo atual</b><div style={{ paddingTop: 8, fontSize: 16 }}>128 meses</div></div>
          <div style={{ textAlign: 'right' }}><b className="small" style={{ color: 'var(--text-2)' }}>Parcela atual</b><div style={{ paddingTop: 8, fontSize: 16 }}>R$ 1200,00</div></div>
        </div>
        <span style={{ position: 'absolute', left: '50%', top: 'calc(50% - 6px)', transform: 'translate(-50%,-50%)', width: 40, height: 40, borderRadius: '50%', background: '#fff', border: '1px solid var(--border)', display: 'grid', placeItems: 'center', color: 'var(--success)' }}><Icon n="swapv" size={22} /></span>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 20 }}>
          <div><b className="small" style={{ color: 'var(--text-2)' }}>Prazo atualizada</b><div style={{ paddingTop: 8, fontWeight: 700, fontSize: 18 }}>{t === 'Prazo' ? '81 meses' : '128 meses'}</div></div>
          <div style={{ textAlign: 'right' }}><b className="small" style={{ color: 'var(--text-2)' }}>Parcela atualizada</b><div style={{ paddingTop: 8, fontWeight: 700, fontSize: 18 }}>{t === 'Prazo' ? 'R$ 980,00' : 'R$ 760,00'}</div></div>
        </div>
      </div>
      <div className="list">
        <Row icon="clock" title="Reduzir prazo" desc="Pagar o meu consórcio mais rápido" check={t === 'Prazo'} chev={false} onClick={() => setT('Prazo')} />
        <Row icon="cash" title="Reduzir parcela" desc="Pagar uma parcela menor" check={t === 'Parcela'} chev={false} onClick={() => setT('Parcela')} />
      </div>
      {sheet && <RecursoSheet total={total} own={Math.min(8000, total)} l={l} onClose={() => setSheet(false)} onSave={(own) => { nav.setStore({ lance: { ...l, amort: t, own, emb: Math.max(0, total - own) } }); setSheet(false); nav.push('lance_resumo') }} />}
    </Screen>
  )
}
function RecursoSheet({ total, own, onClose, onSave }: { total: number; own: number; l: any; onClose: () => void; onSave: (v: number) => void }) {
  const [v, setV] = useState(own)
  return (
    <Sheet title="Recurso próprio" onClose={onClose} footer={<Btn disabled={v > total || v < 0} onClick={() => onSave(v)}>Continuar</Btn>}>
      <p className="sub" style={{ padding: '16px 16px 0', color: 'var(--text)' }}>Defina quanto você deseja pagar em recursos próprios</p>
      <MoneyInput value={v} onChange={setV} />
      <div className="hint" style={{ paddingBottom: 8 }}><Icon n="info" size={16} /> Corresponde ao percentual de {Math.round((v / 18600) * 100)}%</div>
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
        <Field label="Percentual do lance">{l.tipo === 'Lance fixo' ? `${l.pct ?? 20}%` : (l.pct ?? 50)}</Field>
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

type ML = { id: string; tipo: string; data: string; valor: string; status: string; cont: boolean; pend?: boolean }
const MLS: [string, ML[]][] = [
  ['2026', [{ id: '458721', tipo: 'Lance livre', data: '22/02/2026', valor: 'R$ 50.000,00', status: 'Contemplado', cont: true }, { id: '458700', tipo: 'Lance fixo', data: '25/01/2026', valor: 'R$ 50.400,00', status: 'Aguardando assembleia', cont: false, pend: true }]],
  ['2025', [{ id: '458512', tipo: 'Lance livre', data: '20/12/2025', valor: 'R$ 35.000,00', status: 'Não contemplado', cont: false }, { id: '458300', tipo: 'Lance livre', data: '22/11/2025', valor: 'R$ 28.000,00', status: 'Não contemplado', cont: false }]],
]
export function MeusLances() {
  const nav = useNav()
  const [open, setOpen] = useState<Record<string, boolean>>({ '2026': true, '2025': true })
  return (
    <Screen>
      <AppBar right={<button className="iconbtn" aria-label="Sobre" onClick={() => nav.push('meus_lances_info')}><Icon n="info" /></button>} />
      <h1 className="display" style={{ paddingTop: 0, paddingBottom: 0 }}>Meus lances</h1>
      <div className="small muted" style={{ padding: '0 16px 8px' }}>Ofertas de lance por data da assembleia</div>
      {MLS.map(([y, items]) => (
        <div key={y}>
          <button className="row" style={{ paddingTop: 20 }} onClick={() => setOpen({ ...open, [y]: !open[y] })}><span className="tx" style={{ fontWeight: 700, fontSize: 14 }}>{y} ({items.length})</span><span style={{ color: 'var(--primary)' }}><Icon n="collapse" size={18} /></span></button>
          {open[y] && <div className="list">{items.map((m) => (
            <button key={m.id} className="row" onClick={() => !m.pend && nav.push('lance_detalhe', { m })}>
              <span className="tx"><div className="t">{m.tipo}</div><div className="d">{m.data}</div></span>
              <span style={{ textAlign: 'right' }}><div className="t" style={{ fontSize: 15 }}>{m.valor}</div><div className="d" style={{ maxWidth: 110 }}>{m.status}</div></span>
              <span className="chev"><Icon n="chevR" size={20} /></span>
            </button>
          ))}</div>}
        </div>
      ))}
    </Screen>
  )
}
export const MeusLancesInfo = () => (
  <InfoPage title="Sobre meus lances">
    <p style={{ color: 'var(--text)' }}>Aqui você acompanha o histórico dos lances que ofertou nas assembleias do seu consórcio, organizados por ano.</p>
    <p style={{ color: 'var(--text)' }}>Cada lance mostra a modalidade, a data da assembleia, o valor e o resultado: contemplado ou não contemplado.</p>
    <p style={{ color: 'var(--text)' }}>Toque em um lance para ver todos os detalhes. Se ele for contemplado, você escolhe a forma de pagamento e paga em até 5 dias úteis. Se não for, você pode ofertar um novo lance na próxima assembleia.</p>
  </InfoPage>
)
export function LanceDetalhe() {
  const nav = useNav()
  const m: ML = nav.current.params.m ?? MLS[0][1][0]
  return (
    <Screen footer={<Btn onClick={() => nav.push(m.cont ? 'lance_pagar' : 'lance')}>{m.cont ? 'Pagar lance' : 'Ofertar lance'}</Btn>}>
      <AppBar right={<button className="iconbtn" aria-label="Compartilhar" onClick={() => nav.toast('Compartilhar (protótipo)')}><Icon n="export" /></button>} />
      <h1 className="display" style={{ paddingTop: 0, paddingBottom: 0 }}>Detalhe do lance</h1>
      <div className="small muted" style={{ padding: '0 16px 16px' }}>Registro {m.id}</div>
      <div className="sub small">{m.cont ? 'Valor do lance a pagar' : 'Valor do lance'}</div>
      <div className="big-amount" style={{ fontSize: 26 }}>{m.valor}</div>
      {m.cont && <div style={{ padding: '4px 16px 0' }}><Badge>Contemplado</Badge></div>}
      <div className="card tight" style={{ marginTop: 16 }}>
        <Field label="Modalidade do lance">{m.tipo}</Field>
        <Field label="Tipo de oferta">{m.cont ? 'Percentual' : 'Valor'}</Field>
        <div className="fld" style={{ display: 'flex', justifyContent: 'space-between' }}><div><div className="l">Data da oferta</div><div className="v">{m.cont ? '10/02/2026' : '08/12/2025'}</div></div><div style={{ textAlign: 'right' }}><div className="l">Assembleia referente</div><div className="v">{m.data}</div></div></div>
        <Field label="Percentual do lance">{m.cont ? '20%' : '14%'}</Field>
        <Field label="Tipo de amortização">{m.cont ? 'Prazo' : 'Parcela'}</Field>
        <Field label="Pagamento recursos próprios">{m.cont ? 'R$ 30.000,00' : 'R$ 25.000,00'}</Field>
        <Field label="Pagamento lance embutido">{m.cont ? 'R$ 10.000,00' : 'R$ 5.000,00'}</Field>
        <Field label="Pagamento FGTS">{m.cont ? 'R$ 10.000,00' : 'R$ 5.000,00'}</Field>
      </div>
      <b style={{ display: 'block', fontSize: 18, padding: '24px 16px 8px' }}>{m.cont ? 'Amortização após contemplação' : 'Amortização em caso de contemplação'}</b>
      <div className="list">
        <div className="row" style={{ display: 'block' }}><div className="d">Prazo</div><div className="t">{m.cont ? '81 parcelas' : '120 parcelas'}</div></div>
        <div className="row" style={{ display: 'block' }}><div className="d">Parcelas</div><div className="t">{m.cont ? 'R$ 980,00' : 'R$ 850,00'}</div></div>
      </div>
      <div className="infobox" style={{ margin: 16 }}><span style={{ color: 'var(--primary-dark)' }}><Icon n="info" /></span><div>{m.cont ? 'Seu lance foi contemplado. Escolha a forma de pagamento e pague em até 5 dias úteis.' : <><b>Não contemplado</b>Este lance não foi contemplado na assembleia. Você pode ofertar um novo lance na próxima assembleia.</>}</div></div>
    </Screen>
  )
}
export function LancePagar() {
  const nav = useNav()
  const sc = (ic: string, l: string, on: () => void) => <button className="shortcut" onClick={on}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n={ic} /></span>{l}</button>
  return (
    <Screen>
      <AppBar title="Escolha como pagar o lance" />
      <div className="ficon"><Icon n="barcode" /></div>
      <div className="parcel"><div className="small muted" style={{ fontWeight: 500 }}>Total a pagar</div><div className="pv"><b style={{ fontSize: 28 }}>R$ 30.000,00</b></div><div className="muted small">Lance livre · Registro 458721</div></div>
      <div className="shortcuts" style={{ paddingTop: 20 }}>
        {sc('pix', 'Pagar com Pix', () => nav.toast('Código Pix copiado (protótipo)'))}
        {sc('dollar', 'Debitar em conta', () => nav.toast('Débito agendado (protótipo)'))}
        {sc('barcode', 'Gerar boleto', () => nav.replace('lance_boleto'))}
      </div>
      <div className="card tight" style={{ marginTop: 20 }}><Field label="Vencimento">27/10/2026</Field></div>
    </Screen>
  )
}
export function LanceBoleto() {
  const nav = useNav()
  const r = (ic: string, l: string, v: string) => <div className="fld" style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Icon n={ic} /><div><div className="l">{l}</div><div className="v">{v}</div></div></div>
  return (
    <Screen>
      <AppBar onClose />
      <div className="hero-badge blue" style={{ background: '#9fd9e6' }}><span style={{ width: 96, height: 96, borderRadius: '50%', background: '#eafcff', display: 'grid', placeItems: 'center', color: '#0b6b8a', fontSize: 40, fontWeight: 700 }}>i</span></div>
      <h1 className="display" style={{ paddingBottom: 0 }}>Boleto disponível</h1>
      <p className="sub" style={{ color: 'var(--text)' }}>O boleto do seu lance contemplado foi gerado. Faça o download e realize o pagamento dentro do prazo.</p>
      <div className="card tight" style={{ marginTop: 16 }}>
        <div className="fld" style={{ display: 'flex', gap: 12 }}><div style={{ flex: 1 }}><div className="l">Código do boleto</div><div className="v">00190.00009 03144.816060 06809.350313 100000000100000</div></div><button style={{ color: 'var(--primary)' }} onClick={() => nav.toast('Código copiado')}><Icon n="doc" /></button></div>
        {r('bars', 'Modalidade do lance', 'Lance livre')}{r('dollar', 'Forma de pagamento', 'Boleto')}{r('cash', 'Valor do lance', 'R$ 30.000,00')}{r('calendar', 'Vencimento', '27/10/2026')}{r('receipt', 'Número de registro', '458721')}
      </div>
      <div className="shortcuts" style={{ padding: '24px 0' }}>
        <button className="shortcut" onClick={() => nav.popTo('cota_home')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="home" /></span>Voltar ao início</button>
        <button className="shortcut" onClick={() => nav.toast('Abrindo pagamento (protótipo)')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="cash" /></span>Pagar boleto</button>
        <button className="shortcut" onClick={() => nav.toast('Compartilhar (protótipo)')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="share" /></span>Compartilhar boleto</button>
      </div>
    </Screen>
  )
}

export const LanceInfoLivre = () => (
  <InfoPage title="Lance livre">
    <p style={{ color: "var(--text)" }}>Você define o valor do seu lance, respeitando o percentual máximo permitido para o grupo.</p>
    <p style={{ color: "var(--text)" }}>A contemplação será destinada ao participante que ofertar o maior percentual em relação ao valor do crédito atualizado.</p>
    <p style={{ color: "var(--text)" }}>Em caso de empate, o desempate é realizado por sorteio.</p>
  </InfoPage>
)
export const LanceInfoFixo = () => (
  <InfoPage title="Lance fixo">
    <p style={{ color: 'var(--text)' }}>O lance fixo corresponde a <strong>20% do valor do seu saldo devedor</strong>.</p>
    <p style={{ color: 'var(--text)' }}>Para participar, você deve ofertar exatamente esse valor.</p>
    <p style={{ color: 'var(--text)' }}>Se houver mais de um participante com lance fixo na mesma assembleia, a contemplação será definida por sorteio entre eles.</p>
  </InfoPage>
)
export const LanceInfoEmbutido = () => (
  <InfoPage title="Sobre o lance embutido">
    <p style={{ color: "var(--text)" }}>Você pode usar parte do valor da sua carta de crédito para aumentar o valor do lance, sem precisar pagar tudo com recursos próprios.</p>
    <p style={{ color: "var(--text)" }}>O valor utilizado será descontado do crédito disponível após a contemplação.</p>
  </InfoPage>
)
