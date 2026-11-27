import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Field, Icon, KV, MoneyInput, Progress, Row, Screen, Sheet, brl } from '../ui'

export function Objetivo() {
  const nav = useNav()
  const opts: [string, string, string, string][] = [
    ['home', 'Imobiliário', 'Adquira ou reforme imóveis residenciais ou comerciais.', 'Imobiliário'],
    ['car', 'Veículos leves', 'Conquiste seu carro ou moto, novo ou usado', 'Veículos leves'],
    ['truck', 'Veículos pesados', 'Ônibus, caminhões, máquinas e equipamentos agrícolas', 'Veículos pesados'],
  ]
  return (
    <Screen>
      <AppBar />
      <Progress step={1} label="Etapa" />
      <h1 className="display" style={{ paddingTop: 16 }}>Selecione o objetivo</h1>
      <div className="list" style={{ marginTop: 8, borderTop: '1px solid var(--border)' }}>
        {opts.map(([ic, t, d, v]) => (
          <Row key={t} icon={ic} title={t} desc={d} onClick={() => { nav.setStore({ venda: { objetivo: v } }); nav.push('v_simulacao') }} />
        ))}
      </div>
    </Screen>
  )
}

export function Simulacao() {
  const nav = useNav()
  const [tab, setTab] = useState<'credito' | 'parcela'>('credito')
  const [cred, setCred] = useState(180000)
  const [parc, setParc] = useState(500)
  const val = tab === 'credito' ? cred : parc
  const [min, max] = tab === 'credito' ? [50000, 900000] : [310, 10000]
  const ok = val >= min && val <= max
  return (
    <Screen footer={<Btn dk disabled={!ok} onClick={() => { nav.setStore({ venda: { ...(nav.store.venda ?? {}), credito: tab === 'credito' ? cred : 80000 } }); nav.push('v_revisar') }}>Continuar</Btn>}>
      <AppBar title="Escolha como deseja fazer a simulação" />
      <Progress step={2} label="Etapa" />
      <div className="seg2">
        <button className={tab === 'credito' ? 'on' : ''} onClick={() => setTab('credito')}>Valor do crédito</button>
        <button className={tab === 'parcela' ? 'on' : ''} onClick={() => setTab('parcela')}>Valor da parcela</button>
      </div>
      <MoneyInput dark value={val} onChange={tab === 'credito' ? setCred : setParc} />
      <div className={`hint ${ok ? '' : 'err'}`} style={ok ? undefined : { justifyContent: 'center', color: 'var(--danger)' }}>
        <Icon n="info" size={16} /> De {brl(min)} a {brl(max)}
      </div>
    </Screen>
  )
}

export function Revisar() {
  const nav = useNav()
  const v = nav.store.venda ?? {}
  const [tab, setTab] = useState<'p' | 'c'>('p')
  const pessoais: [string, string, string][] = [['mail', 'E-mail', 'gabriel@gmail.com'], ['phone', 'Celular', '(11) 90000-0000'], ['home', 'Endereço', 'Rua Três, 4'], ['dollar', 'Renda pessoal', 'R$ 7.000,00']]
  const compl: [string, string, string][] = [['user', 'Estado civil', 'Solteiro(a)'], ['doc', 'Profissão', 'Analista'], ['dollar', 'Renda familiar', 'R$ 12.000,00']]
  const rows = tab === 'p' ? pessoais : compl
  return (
    <Screen footer={<Btn dk onClick={() => nav.push('v_cotas')}>Continuar</Btn>}>
      <AppBar />
      <Progress step={3} label="Etapa" />
      <h1 className="display" style={{ paddingTop: 12 }}>Revise as informações</h1>
      <div className="sub small" style={{ paddingTop: 16 }}>Valor do crédito</div>
      <div className="big-amount"><small>R$</small> {(v.credito ?? 180000).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 }}>
        <h2 className="sec" style={{ paddingTop: 24 }}>Confira seus dados</h2>
        <button className="btn text" onClick={() => nav.toast('Edição de dados (protótipo)')}>Editar</button>
      </div>
      <div className="seg2" style={{ margin: '0 16px 16px' }}>
        <button className={tab === 'p' ? 'on' : ''} onClick={() => setTab('p')}>Pessoais</button>
        <button className={tab === 'c' ? 'on' : ''} onClick={() => setTab('c')}>Complementares</button>
      </div>
      <div className="card tight">
        {rows.map(([ic, l, val]) => (
          <div key={l} className="fld" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Icon n={ic} /><div><div className="l">{l}</div><div className="v">{val}</div></div>
          </div>
        ))}
      </div>
      <Row title="Cupom de desconto" desc={v.cupom ? v.cupom : 'Não informado'} onClick={() => { nav.setStore({ venda: { ...v, cupom: 'CONSORCIO10' } }); nav.toast('Cupom CONSORCIO10 aplicado') }} />
    </Screen>
  )
}

type Cota = { g: string; credito: number; status: string; parcela: number; prazo: number; embutido: boolean; lance?: number; vagas: string; reduzida?: boolean; cota: string }
const COTAS: Cota[] = [
  { g: '010052', credito: 80000, status: 'em formação', parcela: 520, prazo: 190, embutido: true, vagas: '—', reduzida: true, cota: '10050' },
  { g: '010050', credito: 85000, status: 'em andamento', parcela: 500, prazo: 190, embutido: true, lance: 30, vagas: 'Menos de 10', cota: '10051' },
  { g: '010047', credito: 90000, status: 'em andamento', parcela: 540, prazo: 180, embutido: false, lance: 25, vagas: 'Menos de 10', cota: '10052' },
]
const SORTS = ['Menor parcela', 'Maior parcela', 'Menor valor do crédito', 'Maior valor do crédito', 'Menor prazo', 'Maior prazo', 'Menor lance contemplado', 'Maior lance contemplado']
const sorter: Record<string, (a: Cota, b: Cota) => number> = {
  'Menor parcela': (a, b) => a.parcela - b.parcela,
  'Maior parcela': (a, b) => b.parcela - a.parcela,
  'Menor valor do crédito': (a, b) => a.credito - b.credito,
  'Maior valor do crédito': (a, b) => b.credito - a.credito,
  'Menor prazo': (a, b) => a.prazo - b.prazo,
  'Maior prazo': (a, b) => b.prazo - a.prazo,
  'Menor lance contemplado': (a, b) => (a.lance ?? 99) - (b.lance ?? 99),
  'Maior lance contemplado': (a, b) => (b.lance ?? 0) - (a.lance ?? 0),
}

export function SelecioneCota() {
  const nav = useNav()
  const [q, setQ] = useState('')
  const [sheet, setSheet] = useState(false)
  const [sort, setSort] = useState<string | null>(null)
  const [draft, setDraft] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const cupom = nav.store.venda?.cupom
  const list = COTAS.filter((c) => c.g.includes(q)).sort(sort ? sorter[sort] : () => 0)
  return (
    <Screen>
      <AppBar title="Selecione a cota" back right={<button className="iconbtn" onClick={() => setInfo('Cotas disponíveis conforme o valor de crédito escolhido.')} aria-label="Informações"><Icon n="info" /></button>} />
      <Progress step={4} label="Etapa" />
      <div style={{ display: 'flex', gap: 8, padding: '8px 16px' }}>
        <div className="textfield" style={{ margin: 0, flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, background: 'var(--surface-2)', borderColor: 'transparent', minHeight: 40 }}>
          <Icon n="search" size={20} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar pelo número do grupo" aria-label="Buscar" />
        </div>
        <button className="iconbtn" style={{ background: 'var(--primary-dark)', color: '#fff', width: 40, height: 40 }} onClick={() => nav.toast('Filtros (protótipo)')} aria-label="Filtrar"><Icon n="filter" size={20} /></button>
      </div>
      <div className="chips"><button className="chip" onClick={() => { setDraft(sort); setSheet(true) }}>{sort ?? 'Ordenar'} <Icon n="chevD" size={14} /></button></div>
      {cupom && <div className="alert green" style={{ marginTop: 16 }}><Icon n="verified" /> Cupom {cupom} aplicado</div>}
      <div className="small" style={{ padding: '12px 16px', fontWeight: 500 }}>{list.length} cotas encontradas</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 24 }}>
        {list.map((c) => (
          <div key={c.g} className="card" style={{ padding: 16, gap: 12 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', flex: 'none' }}><Icon n="home" size={22} /></span>
              <div><div className="small muted">Valor do crédito</div><div style={{ fontSize: 22 }}>{brl(c.credito)}</div><div className="small muted">Grupo {c.g} · {c.status}</div></div>
            </div>
            {c.reduzida && <Badge>Parcela reduzida</Badge>}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div><div className="small muted">Parcela{c.reduzida ? ' até contemplação' : ''}</div><b className="small">{brl(c.parcela)}</b></div>
              <div><div className="small muted">Lance embutido</div><b className="small">{c.embutido ? 'Permite' : 'Não permite'}</b></div>
              {c.lance && <div><div className="small muted">Menor % de lance</div><b className="small">{c.lance}%</b></div>}
              <div><div className="small muted">Prazo</div><b className="small">{c.prazo} meses</b></div>
              {c.lance && <div><div className="small muted">Vagas</div><b className="small">{c.vagas}</b></div>}
            </div>
            <div className="actions" style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Btn kind="secondary" block={false} sm onClick={() => nav.push('v_cota_detalhe', { c })}>Selecionar cota</Btn>
            </div>
          </div>
        ))}
      </div>
      {sheet && (
        <Sheet title="Ordenar por" onClose={() => setSheet(false)} footer={<><Btn kind="secondary" onClick={() => { setSort(null); setSheet(false) }}>Limpar</Btn><Btn dk onClick={() => { setSort(draft); setSheet(false) }}>Aplicar</Btn></>}>
          {SORTS.map((s) => <Row key={s} title={s} chev={false} onClick={() => setDraft(s)} icon={undefined} right={<span className={`radio ${draft === s ? 'on' : ''}`} />} />)}
        </Sheet>
      )}
      {info && <Sheet title="Informação" onClose={() => setInfo(null)}><p className="sub" style={{ padding: 16 }}>{info}</p></Sheet>}
    </Screen>
  )
}

export function CotaDetalhe() {
  const nav = useNav()
  const c: Cota = nav.current.params.c ?? COTAS[0]
  const [info, setInfo] = useState<string | null>(null)
  const i = (t: string) => () => setInfo(t)
  return (
    <Screen footer={<><Btn kind="secondary" onClick={() => nav.push('lance_info_livre')}>Simular lance</Btn><Btn dk onClick={() => { nav.setStore({ venda: { ...(nav.store.venda ?? {}), cota: c } }); nav.push('v_contrato') }}>Continuar</Btn></>}>
      <AppBar />
      <h1 className="display">Detalhes da cota</h1>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--badge-bg)', display: 'grid', placeItems: 'center', margin: '8px 16px', color: 'var(--primary-dark)' }}><Icon n="home" size={22} /></div>
      <div className="sub small" style={{ paddingTop: 8 }}>Valor do crédito</div>
      <div className="big-amount"><small>R$</small> {c.credito.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      <h2 className="sec" style={{ paddingTop: 20 }}>Sobre a cota</h2>
      <div className="card tight">
        <Field label="Produto">Imobiliário</Field>
        <Field label="Grupo"><span style={{ display: 'flex', justifyContent: 'space-between' }}>{c.g}<Badge>{c.status}</Badge></span></Field>
        <Field label="Prazo do grupo">{c.prazo} meses</Field>
        <Field label="Cota">{c.cota}</Field>
        <Field label="Parcela"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>{brl(c.parcela)}<div className="d small muted">Reajuste anual em maio</div></span><button className="iconbtn" style={{ width: 32, height: 32 }} onClick={i('A parcela é reajustada anualmente pelo índice do contrato.')}><Icon n="info" /></button></span></Field>
        <Field label="Taxa de administração">3%</Field>
        <Field label="Vagas no grupo">{c.vagas === '—' ? 'Menos de 10' : c.vagas}</Field>
        <Field label="Menor lance contemplado">{c.lance ? `${c.lance}%` : '60%'}</Field>
      </div>
      <h2 className="sec" style={{ paddingTop: 20 }}>Composição da parcela</h2>
      <div className="card tight" style={{ marginBottom: 24 }}>
        {[['Fundo comum', 480, 'Valor destinado à formação do crédito do grupo.'], ['Taxa de administração', 15, 'Remuneração pela administração do grupo.'], ['Fundo de reserva', 20, 'Cobre eventuais inadimplências do grupo.']].map(([l, v, t]) => (
          <Field key={l as string} label={l as string}><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>{brl(v as number)}<button className="iconbtn" style={{ width: 32, height: 32 }} onClick={i(t as string)}><Icon n="info" /></button></span></Field>
        ))}
      </div>
      {info && <Sheet title="Informação" onClose={() => setInfo(null)}><p className="sub" style={{ padding: 16 }}>{info}</p></Sheet>}
    </Screen>
  )
}

export function ReviseContrato() {
  const nav = useNav()
  const v = nav.store.venda ?? {}
  const c: Cota = v.cota ?? COTAS[0]
  const [info, setInfo] = useState(false)
  return (
    <Screen footer={<><Btn dk onClick={() => { nav.setStore({ contracted: true }); nav.reset('v_sucesso') }}>Contratar</Btn><div className="small muted" style={{ textAlign: 'center', padding: '0 8px' }}>Ao assinar, você concorda com o contrato de adesão e o regulamento do grupo.</div></>}>
      <AppBar />
      <h1 className="display">Revise o contrato</h1>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--badge-bg)', display: 'grid', placeItems: 'center', margin: '8px 16px', color: 'var(--primary-dark)' }}><Icon n="home" size={22} /></div>
      <div className="sub small" style={{ paddingTop: 8 }}>Valor do crédito</div>
      <div className="big-amount"><small>R$</small> {c.credito.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      {c.reduzida && <div style={{ padding: '8px 16px 0' }}><Badge>Parcela reduzida</Badge></div>}
      <h2 className="sec" style={{ paddingTop: 20 }}>Resumo do contrato</h2>
      <div className="card tight">
        <Field label="Produto">Imobiliário</Field>
        <Field label="Grupo e cota"><span style={{ display: 'flex', justifyContent: 'space-between' }}><span>{c.g} <span className="muted" style={{ marginLeft: 24 }}>Cota 032</span></span><Badge>{c.status}</Badge></span></Field>
        <Field label="Prazo do grupo">{c.prazo} meses</Field>
        <Field label="Parcela"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>{brl(c.parcela)}<div className="small muted">Reajuste anual em maio</div></span><button className="iconbtn" style={{ width: 32, height: 32 }} onClick={() => setInfo(true)}><Icon n="info" /></button></span></Field>
        <Field label="Taxa de administração">3%</Field>
      </div>
      <h2 className="sec" style={{ paddingTop: 20 }}>Pagamento</h2>
      <div className="card tight" style={{ marginBottom: 24 }}>
        <Field label="Forma de pagamento">Boleto bancário</Field>
        <Field label="Conta para resgate">Ag. 0000-0 C/C 93002-2</Field>
        <Field label="Cupom">{v.cupom ?? 'Não informado'}</Field>
      </div>
      {info && <Sheet title="Reajuste" onClose={() => setInfo(false)}><p className="sub" style={{ padding: 16 }}>A parcela é reajustada anualmente, em maio, pelo índice previsto no contrato.</p></Sheet>}
    </Screen>
  )
}

export function VendaSucesso() {
  const nav = useNav()
  return (
    <Screen footer={<Btn dk onClick={() => nav.reset('consorcio')}>Ir para minhas cotas</Btn>}>
      <AppBar onClose back={false} />
      <div className="hero-badge"><Icon n="check" size={64} /></div>
      <h1 className="display" style={{ textAlign: 'center' }}>Contratação realizada!</h1>
      <p className="sub" style={{ textAlign: 'center' }}>Falta só pagar a 1ª parcela para ativar sua cota.</p>
      <div className="card tight" style={{ marginTop: 16 }}>
        <Field label="Produto">Imobiliário</Field>
        <Field label="Grupo e cota">010052 · 10056</Field>
      </div>
    </Screen>
  )
}
