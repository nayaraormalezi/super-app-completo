import { ReactNode, useEffect, useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Dots, Field, Icon, InfoPage, KV, MoneyInput, Placeholder, Progress, Row, Screen, Sheet, brl } from '../ui'

const T = { color: 'var(--text)' }
const dk = 'var(--primary-dark)'

/* ============ Home de vendas (Mini App Home sem cotas) ============ */
export function VendasHome() {
  const nav = useNav()
  const obj: [string, string, string][] = [['home', 'Imobiliário', 'Adquira ou reforme imóveis residenciais ou comerciais.'], ['car', 'Veículos leves', 'Conquiste seu carro ou moto, novo ou usado.'], ['truck', 'Veículos pesados', 'Ônibus, caminhões, máquinas e equipamentos agrícolas.']]
  return (
    <Screen>
      <AppBar right={<button className="iconbtn" aria-label="Ajuda" onClick={() => nav.push('faq_cotas')}><Icon n="help" /></button>} />
      <h1 className="display" style={{ paddingTop: 0 }}>Consórcio</h1>
      <div className="shortcuts" style={{ justifyContent: 'center' }}>
        <button className="shortcut" onClick={() => nav.push('v_objetivo')}><span className="circle"><Icon n="plus" /></span>Simular</button>
      </div>
      <div className="banner"><div className="bt"><b>Super Sexta | Somente hoje 31/01</b>Descontos imperdíveis na taxa de administração</div><Placeholder label="banner Super Sexta" style={{ width: 132 }} /></div>
      <Dots />
      <h2 className="sec" style={{ paddingTop: 16 }}>Escolha seu objetivo</h2>
      <div className="hscroll">
        {obj.map(([ic, t, d]) => (
          <button key={t} className="cotacard" style={{ width: 320, textAlign: 'left', padding: 16, gap: 8 }} onClick={() => { nav.setStore({ venda: { objetivo: t } }); nav.push('v_simulacao') }}>
            <b style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 16 }}><Icon n={ic} />{t}</b>
            <span className="small muted" style={{ minHeight: 40 }}>{d}</span>
            <span style={{ alignSelf: 'flex-end', color: dk, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>Simular <Icon n="chevR" size={16} /></span>
          </button>
        ))}
      </div>
      <Dots />
      <h2 className="sec" style={{ paddingTop: 16 }}>Confira também</h2>
      <div className="grayrow" style={{ marginBottom: 24 }}>
        {['Parcela Reduzida', 'Consórcio da Gente', 'Plano Flex'].map((t) => (
          <button key={t} className="row" onClick={() => nav.push('v_objetivo')}><span className="thumb" /><span className="tx"><div className="t">{t}</div></span><span className="chev" style={{ color: dk }}><Icon n="chevR" size={20} /></span></button>
        ))}
      </div>
    </Screen>
  )
}

/* ============ 1 · Objetivo ============ */
export function Objetivo() {
  const nav = useNav()
  const cur = nav.store.venda?.objetivo ?? 'Imobiliário'
  const opts: [string, string, string][] = [['home', 'Imobiliário', 'Adquira ou reforme imóveis residenciais ou comerciais'], ['car', 'Veículos leves', 'Conquiste seu carro ou moto, novo ou usado'], ['truck', 'Veículos pesados', 'Ônibus, caminhões, máquinas e equipamentos agrícolas']]
  return (
    <Screen>
      <AppBar />
      <Progress step={1} label="Etapa" />
      <h1 className="display" style={{ paddingTop: 16 }}>Selecione o objetivo</h1>
      <div className="list" style={{ marginTop: 16 }}>
        {opts.map(([ic, t, d]) => <Row key={t} icon={ic} title={t} desc={d} check={cur === t} onClick={() => { nav.setStore({ venda: { ...(nav.store.venda ?? {}), objetivo: t } }); nav.push('v_simulacao') }} />)}
      </div>
    </Screen>
  )
}

/* ============ 2 · Simulação ============ */
export function Simulacao() {
  const nav = useNav()
  const [tab, setTab] = useState<'credito' | 'parcela'>('credito')
  const [cred, setCred] = useState(180000)
  const [parc, setParc] = useState(500)
  const val = tab === 'credito' ? cred : parc
  const [min, max] = tab === 'credito' ? [50000, 900000] : [310, 10000]
  const ok = val >= min && val <= max
  return (
    <Screen footer={<Btn dk disabled={!ok} onClick={() => { nav.setStore({ venda: { ...(nav.store.venda ?? {}), credito: tab === 'credito' ? cred : 180000 } }); nav.push('v_revisar') }}>Continuar</Btn>}>
      <AppBar title="Escolha como deseja fazer a simulação" />
      <Progress step={2} label="Etapa" />
      <div className="seg2">
        <button className={tab === 'credito' ? 'on' : ''} onClick={() => setTab('credito')}>Valor do crédito</button>
        <button className={tab === 'parcela' ? 'on' : ''} onClick={() => setTab('parcela')}>Valor da parcela</button>
      </div>
      <MoneyInput dark value={val} onChange={tab === 'credito' ? setCred : setParc} />
      <div className={`hint ${ok ? '' : 'err'}`} style={{ justifyContent: 'center' }}><Icon n="info" size={16} /> De {brl(min)} a {brl(max)}</div>
    </Screen>
  )
}

/* ============ 3 · Revisão ============ */
export function Revisar() {
  const nav = useNav()
  const v = nav.store.venda ?? {}
  const [tab, setTab] = useState<'p' | 'c'>('p')
  const [sheet, setSheet] = useState<null | 'cupom' | 'conjuge'>(null)
  const casado = !!v.casado
  const pessoais: [string, string, string, (() => void)?][] = [['mail', 'E-mail', 'gabriel@gmail.com'], ['phone', 'Celular', '(11) 90000-0000'], ['home', 'Endereço', 'Rua Três, 4'], ['dollar', casado ? 'Renda pessoal' : 'Renda', 'R$ 7.000,00']]
  if (casado) pessoais.push(['dollar', 'Renda do cônjuge', v.rendaConjuge ? brl(v.rendaConjuge) : 'Não informada', () => setSheet('conjuge')])
  const compl: [string, string, string, (() => void)?][] = [['user', 'Estado civil', casado ? 'Casado(a)' : 'Solteiro(a)', () => nav.setStore({ venda: { ...v, casado: !casado } })], ['doc', 'Profissão', 'Analista'], ['calendar', 'Data de nascimento', '10/05/1990']]
  const rows = tab === 'p' ? pessoais : compl
  return (
    <Screen footer={<Btn dk onClick={() => nav.push('v_cotas')}>Continuar</Btn>}>
      <AppBar />
      <Progress step={3} label="Etapa" />
      <h1 className="display" style={{ paddingTop: 12 }}>Revise as informações</h1>
      <div className="sub small" style={{ paddingTop: 16 }}>Valor do crédito</div>
      <div className="big-amount" style={{ fontWeight: 500 }}><small style={{ color: '#5a6670' }}>R$</small> {(v.credito ?? 180000).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 8px 0 16px' }}>
        <b style={{ fontSize: 18, fontWeight: 500 }}>Confira seus dados</b>
        <button className="btn text" style={{ color: dk, fontSize: 16 }} onClick={() => nav.push('v_dados')}>Editar</button>
      </div>
      <div className="seg2">
        <button className={tab === 'p' ? 'on' : ''} onClick={() => setTab('p')}>Pessoais</button>
        <button className={tab === 'c' ? 'on' : ''} onClick={() => setTab('c')}>Complementares</button>
      </div>
      <div className="card tight">
        {rows.map(([ic, l, val, on]) => (
          <button key={l} className="fld" style={{ display: 'flex', gap: 16, alignItems: 'center', width: '100%', textAlign: 'left' }} onClick={on}>
            <Icon n={ic} /><div style={{ flex: 1 }}><div className="l">{l}</div><div className="v">{val}</div></div>{on && <span style={{ color: dk }}><Icon n="chevR" size={20} /></span>}
          </button>
        ))}
      </div>
      {tab === 'c' && <p className="small muted" style={{ padding: '8px 16px 0' }}>Toque em Estado civil para simular a variação “casado” (renda do cônjuge).</p>}
      <div className="list" style={{ marginTop: 16 }}>
        <Row title={v.cupom ?? 'Não informado'} desc="Cupom de desconto" onClick={() => setSheet('cupom')} />
      </div>
      {sheet === 'cupom' && <CupomSheet onClose={() => setSheet(null)} onSave={(c) => { nav.setStore({ venda: { ...v, cupom: c } }); setSheet(null) }} />}
      {sheet === 'conjuge' && <ConjugeSheet onClose={() => setSheet(null)} onSave={(n) => { nav.setStore({ venda: { ...v, rendaConjuge: n } }); setSheet(null) }} />}
    </Screen>
  )
}
function CupomSheet({ onClose, onSave }: { onClose: () => void; onSave: (c: string) => void }) {
  const [c, setC] = useState('')
  const [err, setErr] = useState(false)
  return (
    <Sheet title="Cupom de desconto" onClose={onClose} footer={<Btn dk onClick={() => (c.trim().toUpperCase() === 'CONSORCIO10' ? onSave('CONSORCIO10') : setErr(true))}>Salvar</Btn>}>
      <div style={{ padding: '16px 16px 0' }}>
        <input value={c} onChange={(e) => { setC(e.target.value); setErr(false) }} placeholder="Digite o código" aria-label="Código do cupom" style={{ width: '100%', border: 0, borderBottom: `1px solid ${err ? 'var(--danger)' : 'var(--text-2)'}`, outline: 0, fontSize: 18, padding: '10px 0', color: err ? 'var(--danger)' : 'var(--text)' }} />
        {err ? <div className="hint err" style={{ padding: 0 }}><Icon n="alert" size={18} /> Cupom inválido. Confira o código e tente novamente.</div>
          : <div className="small muted" style={{ paddingTop: 8 }}>Use o código exatamente como recebeu</div>}
        <div className="small" style={{ color: 'var(--text-3)', paddingTop: 4 }}>Dica do protótipo: CONSORCIO10</div>
      </div>
    </Sheet>
  )
}
function ConjugeSheet({ onClose, onSave }: { onClose: () => void; onSave: (n: number) => void }) {
  const [v, setV] = useState(0)
  return (
    <Sheet title="Renda do cônjuge" onClose={onClose} footer={<Btn dk onClick={() => onSave(v)}>Salvar</Btn>}>
      <MoneyInput dark value={v} onChange={setV} />
      <div className="hint"><Icon n="info" size={16} /> Informe a renda mensal bruta para compor a renda familiar</div>
    </Sheet>
  )
}
export function DadosCadastro() {
  const nav = useNav()
  return (
    <Screen footer={<Btn dk onClick={() => nav.back()}>Salvar</Btn>}>
      <AppBar title="Confira seus dados" />
      <div style={{ margin: '0 16px', height: 360 }}><Placeholder label="Mini app de cadastro (slot no Figma)" style={{ height: '100%', borderRadius: 16 }} /></div>
    </Screen>
  )
}

/* ============ 4 · Escolha da cota ============ */
type Cota = { g: string; credito: number; status: 'em formação' | 'em andamento'; parcela: number; prazo: number; embutido: boolean; lance?: number; vagas: string; reduzida?: boolean; cota: string }
const COTAS: Cota[] = [
  { g: '010052', credito: 80000, status: 'em formação', parcela: 520, prazo: 190, embutido: true, vagas: 'Menos de 10', reduzida: true, cota: '10050' },
  { g: '010050', credito: 85000, status: 'em andamento', parcela: 500, prazo: 190, embutido: true, lance: 30, vagas: 'Menos de 10', cota: '10051' },
  { g: '010047', credito: 90000, status: 'em andamento', parcela: 540, prazo: 180, embutido: false, lance: 25, vagas: 'Menos de 10', cota: '10052' },
]
const SORTS = ['Menor parcela', 'Maior parcela', 'Menor valor do crédito', 'Maior valor do crédito', 'Menor prazo', 'Maior prazo', 'Menor lance contemplado', 'Maior lance contemplado']
const sorter: Record<string, (a: Cota, b: Cota) => number> = {
  'Menor parcela': (a, b) => a.parcela - b.parcela, 'Maior parcela': (a, b) => b.parcela - a.parcela,
  'Menor valor do crédito': (a, b) => a.credito - b.credito, 'Maior valor do crédito': (a, b) => b.credito - a.credito,
  'Menor prazo': (a, b) => a.prazo - b.prazo, 'Maior prazo': (a, b) => b.prazo - a.prazo,
  'Menor lance contemplado': (a, b) => (a.lance ?? 99) - (b.lance ?? 99), 'Maior lance contemplado': (a, b) => (b.lance ?? 0) - (a.lance ?? 0),
}
const InfoI = ({ on }: { on: () => void }) => <button className="ib" style={{ color: dk, display: 'inline-grid', verticalAlign: 'middle', marginLeft: 6 }} onClick={on}><Icon n="info" size={20} /></button>

export function SelecioneCota() {
  const nav = useNav()
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [sheet, setSheet] = useState(false)
  const [sort, setSort] = useState<string | null>(null)
  const [draft, setDraft] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const f: string[] = nav.store.vfiltros ?? []
  const cupom = nav.store.venda?.cupom
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])
  const list = COTAS.filter((c) => c.g.includes(q))
    .filter((c) => !f.includes('Parcela reduzida') || c.reduzida)
    .filter((c) => !f.includes('Em formação') || c.status === 'em formação')
    .filter((c) => !f.includes('Em andamento') || c.status === 'em andamento')
    .filter((c) => !f.includes('Sem lance embutido') || !c.embutido)
    .sort(sort ? sorter[sort] : () => 0)
  const sk = (h: number, w = '100%', r = 8) => <span style={{ display: 'block', height: h, width: w, borderRadius: r, background: '#e3e8e8' }} />
  return (
    <Screen>
      <AppBar title="Selecione a cota" right={<button className="iconbtn dark" onClick={() => setInfo('As cotas exibidas consideram o valor e o objetivo escolhidos na simulação.')} aria-label="Informações"><Icon n="info" /></button>} />
      <Progress step={4} label="Etapa" />
      <div style={{ display: 'flex', gap: 8, padding: '16px 16px 8px', alignItems: 'center' }}>
        <div className="textfield" style={{ margin: 0, flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, background: 'var(--surface-2)', borderColor: 'transparent', minHeight: 40 }}>
          <Icon n="search" size={20} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar pelo número do grupo" aria-label="Buscar" />
          {q && <button style={{ color: dk }} onClick={() => setQ('')} aria-label="Limpar"><Icon n="close" size={20} /></button>}
        </div>
        <button className="iconbtn" style={{ background: dk, color: '#fff', width: 32, height: 32 }} onClick={() => nav.push('v_filtros')} aria-label="Filtrar"><Icon n="filter" size={18} /></button>
      </div>
      <div className="chips"><button className="chip" style={{ background: 'var(--surface-2)', border: 0, fontWeight: 500 }} onClick={() => { setDraft(sort); setSheet(true) }}>{sort ?? 'Ordenar'} <Icon n="caret" size={16} /></button></div>
      {!list.length ? (
        <div className="empty" style={{ paddingTop: 48 }}><Icon n="search" size={28} /><b>Nenhum resultado encontrado</b><p>Tente buscar por outros termos ou ajustar os filtros aplicados.</p></div>
      ) : (
        <>
          {cupom && <div className="alert green" style={{ marginTop: 24 }}><Icon n="verified" /> Cupom {cupom} aplicado</div>}
          <div className="small" style={{ padding: '12px 16px', fontWeight: 500 }}>{list.length} cotas encontradas</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 24 }}>
            {list.map((c) => loading ? (
              <div key={c.g} className="card" style={{ padding: 24, gap: 16 }}>
                <div style={{ display: 'flex', gap: 16 }}><span style={{ width: 64, height: 64, borderRadius: '50%', background: '#e3e8e8', flex: 'none' }} /><div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>{sk(16, '40%')}{sk(28, '60%')}{sk(16, '55%')}</div></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>{sk(44)}{sk(44)}{sk(44)}{sk(44)}</div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>{sk(44, '92px', 22)}{sk(44, '92px', 22)}</div>
              </div>
            ) : (
              <div key={c.g} className="cotacard" style={{ margin: '0 16px', gap: 12 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', flex: 'none', color: 'var(--text-2)' }}><Icon n="home" size={22} /></span>
                  <div><div className="small muted">Valor do crédito</div><div style={{ fontSize: 22 }}>{brl(c.credito)}</div><div className="small muted">Grupo {c.g} · {c.status}</div></div>
                </div>
                {c.reduzida && <Badge>Parcela reduzida</Badge>}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 12px', fontSize: 14 }}>
                  <div><div className="muted">Parcela{c.reduzida ? ' até contemplação' : ''}</div><b>{brl(c.parcela)}</b><InfoI on={() => setInfo('Valor da parcela mensal até a contemplação.')} /></div>
                  <div><div className="muted">Lance embutido</div><b>{c.embutido ? 'Permite' : 'Não permite'}</b><InfoI on={() => setInfo('Permite usar parte do crédito para compor o lance.')} /></div>
                  {c.lance && <div><div className="muted">Menor % de lance</div><b>{c.lance}%</b><InfoI on={() => setInfo('Menor percentual de lance contemplado na última assembleia.')} /></div>}
                  <div><div className="muted">Prazo</div><b>{c.prazo} meses</b></div>
                  {c.lance && <div><div className="muted">Vagas</div><b>{c.vagas}</b></div>}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Btn kind="secondary" block={false} onClick={() => nav.push('v_cota_detalhe', { c })}><span style={{ color: dk }}>Selecionar cota</span></Btn></div>
              </div>
            ))}
          </div>
        </>
      )}
      {sheet && (
        <Sheet title="Ordenar por" onClose={() => setSheet(false)} footer={<><Btn kind="secondary" onClick={() => { setSort(null); setSheet(false) }}>Limpar</Btn><Btn dk onClick={() => { setSort(draft); setSheet(false) }}>Aplicar</Btn></>}>
          <div style={{ padding: '8px 0' }}>{SORTS.map((s) => <button key={s} className="row" style={{ padding: '10px 16px' }} onClick={() => setDraft(s)}><span className={`radio ${draft === s ? 'on' : ''}`} /><span className="tx"><div className="t">{s}</div></span></button>)}</div>
        </Sheet>
      )}
      {info && <Sheet title="Informação" onClose={() => setInfo(null)}><p className="sub" style={{ padding: 16 }}>{info}</p></Sheet>}
    </Screen>
  )
}

export function VFiltros() {
  const nav = useNav()
  const [sel, setSel] = useState<string[]>(nav.store.vfiltros ?? [])
  const t = (x: string) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x])
  const sec = (title: string, items: string[]) => (
    <div className="fsec">
      <div className="fh">{title}<span style={{ color: 'var(--primary)' }}><Icon n="collapse" size={20} /></span></div>
      <div className="fc">{items.map((x) => <button key={x} className={`fchip ${sel.includes(x) ? 'on' : ''}`} onClick={() => t(x)}>{sel.includes(x) && <Icon n="check" size={16} />}{x}</button>)}</div>
    </div>
  )
  return (
    <Screen footer={<><Btn kind="secondary" onClick={() => setSel([])}>Limpar filtros</Btn><Btn dk onClick={() => { nav.setStore({ vfiltros: sel }); nav.back() }}>Aplicar filtros</Btn></>}>
      <AppBar title="Filtros" onClose />
      {sec('Lance embutido', ['Com lance embutido', 'Sem lance embutido'])}
      {sec('Tipo de grupo', ['Em formação', 'Em andamento'])}
      {sec('Campanhas', ['Parcela reduzida', 'Consórcio da Gente', 'Plano Flex'])}
      {sec('Prazo', ['Até 120 meses', 'De 121 a 180 meses', 'Mais de 180 meses'])}
    </Screen>
  )
}

/* ============ Detalhes da cota ============ */
export function CotaDetalhe() {
  const nav = useNav()
  const c: Cota = nav.current.params.c ?? COTAS[0]
  const [info, setInfo] = useState<string | null>(null)
  const ib = (t: string, dark?: boolean) => <button className="iconbtn" style={{ width: 32, height: 32, color: dark ? 'var(--text)' : dk }} onClick={() => setInfo(t)}><Icon n="info" /></button>
  return (
    <Screen footer={<><Btn kind="secondary" onClick={() => nav.push('lance_info_livre')}><span style={{ color: dk }}>Simular lance</span></Btn><Btn dk onClick={() => { nav.setStore({ venda: { ...(nav.store.venda ?? {}), cota: c } }); nav.push('v_seguro') }}>Continuar</Btn></>}>
      <AppBar />
      <h1 className="display">Detalhes da cota</h1>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--badge-bg)', display: 'grid', placeItems: 'center', margin: '16px', color: dk }}><Icon n="home" size={22} /></div>
      <div className="sub small">Valor do crédito</div>
      <div className="big-amount" style={{ fontWeight: 500 }}><small style={{ color: '#5a6670' }}>R$</small> {c.credito.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      <b style={{ display: 'block', fontSize: 18, fontWeight: 500, padding: '28px 16px 12px' }}>Sobre a cota</b>
      <div className="card tight">
        <Field label="Produto">Imobiliário</Field>
        <Field label="Grupo"><span style={{ display: 'flex', justifyContent: 'space-between' }}>{c.g}<Badge>{c.status}</Badge></span></Field>
        <Field label="Prazo do grupo">{c.prazo} meses</Field>
        <Field label="Cota">{c.cota}</Field>
        <Field label="Parcela"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>{brl(c.parcela)}<div className="small muted">Reajuste anual em maio</div></span>{ib('A parcela é reajustada anualmente, em maio, pelo índice previsto no contrato.')}</span></Field>
        <Field label="Taxa de administração">3%</Field>
        <Field label="Vagas no grupo">{c.vagas}</Field>
        {c.lance && <Field label="Menor lance contemplado">60%</Field>}
      </div>
      <b style={{ display: 'block', fontSize: 18, fontWeight: 500, padding: '28px 16px 12px' }}>Composição da parcela</b>
      <div className="card tight" style={{ marginBottom: 24 }}>
        <Field label="Fundo comum"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>{brl(480)}{ib('Valor destinado à formação do crédito do grupo.')}</span></Field>
        <Field label="Taxa de administração"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>{brl(15)}{ib('Remuneração pela administração do grupo.', true)}</span></Field>
        <Field label="Fundo de reserva"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>{brl(20)}{ib('Cobre eventuais inadimplências do grupo.')}</span></Field>
      </div>
      {info && <Sheet title="Informação" onClose={() => setInfo(null)}><p className="sub" style={{ padding: 16 }}>{info}</p></Sheet>}
    </Screen>
  )
}

/* ============ Seguro prestamista ============ */
export function Seguro() {
  const nav = useNav()
  const go = (seguro: boolean) => { nav.setStore({ venda: { ...(nav.store.venda ?? {}), seguro } }); nav.push('v_pagamento') }
  const rowC = (title: string, a: string, b: string) => (
    <div style={{ borderBottom: '1px solid var(--border)', padding: '16px 0 0' }}>
      <b style={{ display: 'block', fontSize: 18, fontWeight: 500, lineHeight: '28px', padding: '0 16px' }}>{title}</b>
      <div style={{ display: 'flex' }}><div style={{ flex: 1, padding: '16px', borderRight: '1px solid var(--border)' }}>{a}</div><div style={{ flex: 1, padding: '16px' }}>{b}</div></div>
    </div>
  )
  return (
    <Screen footer={<><Btn kind="secondary" onClick={() => go(true)}><span style={{ color: dk }}>Contratar seguro</span></Btn><Btn dk onClick={() => go(false)}>Continuar sem seguro</Btn></>}>
      <AppBar />
      <h1 className="display">Seguro prestamista</h1>
      <div style={{ display: 'flex', padding: '24px 16px 8px' }}>
        <div style={{ flex: 1, textAlign: 'center', paddingTop: 30 }}><span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--surface-2)', display: 'inline-grid', placeItems: 'center' }}><Icon n="shield" /></span><div style={{ fontFamily: 'var(--font-display)', fontSize: 22, paddingTop: 12 }}>Sem seguro</div></div>
        <div style={{ flex: 1, textAlign: 'center' }}><Badge><Icon n="check" size={14} /> Melhor escolha</Badge><div style={{ height: 6 }} /><span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--success-bg)', color: 'var(--success)', display: 'inline-grid', placeItems: 'center' }}><Icon n="shield" /></span><div style={{ fontFamily: 'var(--font-display)', fontSize: 22, paddingTop: 12 }}>Com seguro</div></div>
      </div>
      {rowC('Valor da parcela', 'R$ 515,00/mês', 'R$ 520,00/mês')}
      {rowC('Quitação em caso de invalidez por acidente ou morte', 'Não coberto', 'Coberto')}
      {rowC('Sorteio mensal de até R$ 50 mil', 'Não participa', 'Participa')}
      <div style={{ margin: 16, background: '#fff0d9', borderRadius: 16, padding: 16, color: '#7a4a00', display: 'flex', gap: 16 }}>
        <span style={{ flex: 'none' }}><Icon n="star" /></span>
        <div style={{ fontSize: 16, lineHeight: '24px' }}>O seguro prestamista quita o saldo da sua cota em caso de invalidez por acidente ou morte e você concorre a sorteios mensais de até R$ 50 mil.<div style={{ textAlign: 'right', fontWeight: 500, fontSize: 14, paddingTop: 8 }}>Saiba mais ›</div></div>
      </div>
    </Screen>
  )
}

/* ============ 5 · Dados de pagamento ============ */
export function DadosPagamento() {
  const nav = useNav()
  const pen = <span style={{ color: dk }}><Icon n="pencil" size={20} /></span>
  return (
    <Screen footer={<Btn dk onClick={() => nav.push('v_contrato')}>Continuar</Btn>}>
      <AppBar title="Dados de pagamento" />
      <Progress step={5} label="Etapa" />
      <div className="card tight" style={{ marginTop: 24 }}>
        <button className="fld" style={{ display: 'flex', width: '100%', textAlign: 'left', alignItems: 'center' }} onClick={() => nav.toast('Alterar forma de pagamento (sub-fluxo do Figma)')}><div style={{ flex: 1 }}><div className="l">Forma de pagamento</div><div className="v">Débito em conta</div></div>{pen}</button>
        <button className="fld" style={{ display: 'flex', width: '100%', textAlign: 'left', alignItems: 'center' }} onClick={() => nav.toast('Alterar conta para devolução (sub-fluxo do Figma)')}><div style={{ flex: 1 }}><div className="l">Conta para devolução</div><div className="v">Caixa Econômica Federal</div><div className="l">CC. 000003042323-0</div></div>{pen}</button>
      </div>
      <b style={{ display: 'block', fontSize: 18, padding: '28px 16px 8px' }}>Conta para pagamento</b>
      <div className="list">
        <div className="row"><span style={{ width: 24, height: 24, borderRadius: '50%', background: '#0033ff', color: '#f39200', fontWeight: 900, display: 'grid', placeItems: 'center', fontSize: 13 }}>X</span><span className="tx"><div className="d">Banco</div><div className="t">Caixa Econômica Federal</div></span></div>
        <Row title="Conta corrente" desc="Conta para débito" onClick={() => nav.toast('Selecionar conta (sub-fluxo do Figma)')} />
        <div className="row" style={{ display: 'block' }}><div className="d">Agência</div><div className="t">1041</div><div className="d">Ag. Comercial Sul</div></div>
        <div className="row" style={{ display: 'block' }}><div className="d">Conta</div><div className="t">001 239401-2</div></div>
        <div className="row" style={{ display: 'block' }}><div className="d">Dia do vencimento</div><div className="t">Todo dia 15</div></div>
      </div>
    </Screen>
  )
}

/* ============ Revise o contrato ============ */
export function ReviseContrato() {
  const nav = useNav()
  const v = nav.store.venda ?? {}
  const c: Cota = v.cota ?? COTAS[0]
  const [info, setInfo] = useState(false)
  return (
    <Screen footer={<><Btn dk onClick={() => nav.push('v_adesao')}>Contratar</Btn><div className="small muted" style={{ textAlign: 'center', padding: '0 8px' }}>Ao assinar, você concorda com o contrato de adesão e o regulamento do grupo.</div></>}>
      <AppBar />
      <h1 className="display">Revise o contrato</h1>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--badge-bg)', display: 'grid', placeItems: 'center', margin: 16, color: dk }}><Icon n="home" size={22} /></div>
      <div className="sub small">Valor do crédito</div>
      <div className="big-amount" style={{ fontWeight: 500 }}><small style={{ color: '#5a6670' }}>R$</small> {c.credito.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
      {c.reduzida && <div style={{ padding: '4px 16px 0' }}><Badge>Parcela reduzida</Badge></div>}
      <b style={{ display: 'block', fontSize: 18, fontWeight: 500, padding: '28px 16px 12px' }}>Resumo do contrato</b>
      <div className="card tight">
        <Field label="Produto">Imobiliário</Field>
        <Field label="Grupo e cota"><span style={{ display: 'flex', justifyContent: 'space-between' }}><span>{c.g} <span className="muted" style={{ marginLeft: 48 }}>Cota 032</span></span><Badge>{c.status}</Badge></span></Field>
        <Field label="Prazo do grupo">{c.prazo} meses</Field>
        <Field label="Parcela"><span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>{brl(c.parcela)}<div className="small muted">Reajuste anual em maio</div></span><button className="iconbtn" style={{ width: 32, height: 32, color: dk }} onClick={() => setInfo(true)}><Icon n="info" /></button></span></Field>
        <Field label="Taxa de administração">3%</Field>
      </div>
      <b style={{ display: 'block', fontSize: 18, fontWeight: 500, padding: '28px 16px 12px' }}>Pagamento</b>
      <div className="card tight" style={{ marginBottom: 24 }}>
        <Field label="Forma de pagamento">Boleto bancário</Field>
        <Field label="Conta para resgate">Ag. 0000-0 C/C 93002-2</Field>
        <Field label="Cupom">{v.cupom ?? 'Não informado'}</Field>
      </div>
      {info && <Sheet title="Reajuste" onClose={() => setInfo(false)}><p className="sub" style={{ padding: 16 }}>A parcela é reajustada anualmente, em maio, pelo índice previsto no contrato.</p></Sheet>}
    </Screen>
  )
}

/* ============ Parcela de adesão ============ */
export function Adesao() {
  const nav = useNav()
  const sc = (ic: ReactNode, l: ReactNode, on: () => void) => <button className="shortcut" onClick={on}><span className="circle" style={{ background: 'var(--surface-2)' }}>{ic}</span>{l}</button>
  const done = (k: 'boleto' | 'debito') => { nav.setStore({ contracted: true }); nav.reset(k === 'boleto' ? 'v_boleto' : 'v_sucesso') }
  return (
    <Screen>
      <AppBar onClose title="Escolha como pagar a parcela de adesão" right={<button className="iconbtn" aria-label="Informações" onClick={() => nav.push('v_adesao_info')}><Icon n="info" /></button>} />
      <div className="ficon" style={{ color: dk }}><Icon n="barcode" /></div>
      <div className="parcel"><div className="small muted" style={{ fontWeight: 500 }}>Total a pagar</div><div className="pv"><b style={{ fontSize: 28, fontWeight: 500 }}><span style={{ color: '#5a6670' }}>R$</span> 520,00</b></div><div className="muted small">1ª parcela</div></div>
      <div className="shortcuts" style={{ paddingTop: 20 }}>
        {sc(<Icon n="pix" />, 'Pagar com Pix', () => nav.toast('Código Pix copiado (protótipo)'))}
        {sc(<Icon n="dollar" />, <>Debitar em<br />conta</>, () => done('debito'))}
        {sc(<Icon n="barcode" />, 'Gerar boleto', () => done('boleto'))}
      </div>
      <div className="card tight" style={{ marginTop: 20 }}><Field label="Vencimento">12/03/2025</Field></div>
    </Screen>
  )
}
export const AdesaoInfo = () => (
  <InfoPage title="Parcela de adesão">
    <p style={T}>A parcela de adesão é o primeiro pagamento do seu consórcio. A contratação só é efetivada após a confirmação do pagamento.</p>
    <p style={T}>Após a confirmação, acompanhe as próximas etapas e as orientações da CAIXA Consórcio.</p>
  </InfoPage>
)

const tx = (ic: string, l: string, v: string, extra?: ReactNode) => (
  <div className="fld" style={{ display: 'flex', gap: 16, alignItems: 'center' }}><Icon n={ic} /><div style={{ flex: 1 }}><div className="l">{l}</div><div className="v">{v}</div></div>{extra}</div>
)
export function Boleto() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar onClose back={true} />
      <div className="hero-badge blue" style={{ background: '#9fd9e6' }}><span style={{ width: 96, height: 96, borderRadius: '50%', background: '#eafcff', display: 'grid', placeItems: 'center', color: '#0b6b8a', fontSize: 40, fontWeight: 700 }}>i</span></div>
      <h1 className="display" style={{ paddingBottom: 0 }}>Aguardando pagamento do boleto</h1>
      <p className="sub" style={T}>Pague a 1ª parcela em até 3 dias úteis para ativar seu consórcio.</p>
      <div className="card tight" style={{ marginTop: 16 }}>
        <div className="fld" style={{ display: 'flex', gap: 12 }}><div style={{ flex: 1 }}><div className="l">Código do boleto</div><div className="v">00190.00009 03144.816060 06809.350313 100000000100000</div></div><button style={{ color: dk }} onClick={() => nav.toast('Código copiado')} aria-label="Copiar"><Icon n="doc" /></button></div>
        {tx('home', 'Produto', 'Consórcio Imobiliário')}
        {tx('dollar', 'Forma de pagamento', 'Boleto')}
        {tx('cash', 'Valor da 1ª parcela', 'R$ 520,00')}
        {tx('calendar', 'Vencimento', '14/10/2026')}
      </div>
      <div className="shortcuts" style={{ padding: '24px 0' }}>
        <button className="shortcut" onClick={() => nav.reset('v_minhas')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="home" /></span>Voltar ao Início</button>
        <button className="shortcut" onClick={() => nav.toast('Abrindo pagamento (protótipo)')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="cash" /></span>Pagar boleto</button>
        <button className="shortcut" onClick={() => nav.toast('Compartilhar (protótipo)')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="share" /></span>Compartilhar boleto</button>
      </div>
    </Screen>
  )
}
export function VendaSucesso() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar onClose />
      <div className="hero-badge"><Icon n="check" size={64} /></div>
      <h1 className="display">Contratação realizada com sucesso</h1>
      <div className="card tight" style={{ marginTop: 8 }}>
        {tx('home', 'Produto', 'Consórcio Imobiliário')}
        {tx('dollar', 'Forma de pagamento', 'Débito automático')}
        {tx('cash', 'Valor da 1ª parcela', 'R$ 520,00')}
        {tx('calendar', 'Data do pagamento', '10/10/2026')}
      </div>
      <div className="shortcuts" style={{ paddingTop: 32 }}>
        <button className="shortcut" onClick={() => nav.reset('v_minhas')}><span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n="home" /></span>Voltar ao Início</button>
      </div>
    </Screen>
  )
}

/* ============ Pós-venda imediato ============ */
export function MinhasCotasNova() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar right={<button className="iconbtn" aria-label="Informações" onClick={() => nav.push('info_valores')}><Icon n="info" /></button>} />
      <h1 className="display" style={{ paddingTop: 0 }}>Consórcio</h1>
      <div className="shortcuts" style={{ justifyContent: 'center' }}><button className="shortcut" onClick={() => nav.push('v_objetivo')}><span className="circle"><Icon n="plus" /></span>Simular</button></div>
      <div className="banner"><div className="bt"><b>Super Sexta | Somente hoje 31/01</b>Descontos imperdíveis na taxa de administração</div><Placeholder label="banner Super Sexta" style={{ width: 132 }} /></div>
      <Dots />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 8 }}>
        <h2 className="sec">Minhas cotas</h2><button className="btn text" style={{ color: dk, fontSize: 16 }} onClick={() => nav.push('cotas')}>Mostrar todas</button>
      </div>
      <div className="cotacard" style={{ margin: '0 16px' }}>
        <div className="ct" style={{ fontSize: 24 }}>Imobiliário</div>
        <div className="badges"><Badge>1ª parcela pendente</Badge></div>
        <KV k="Grupo" v="032" /><KV k="Cota" v="10056" /><KV k="Valor do crédito" v="R$ 80.000,00" />
        <div className="actions"><Btn dk block={false} onClick={() => nav.push('v_cota_nova')}>Pagar a adesão</Btn></div>
      </div>
      <h2 className="sec" style={{ paddingTop: 24 }}>Confira também</h2>
      <div className="grayrow" style={{ marginBottom: 24 }}>
        {['Parcela Reduzida', 'Consórcio da Gente', 'Plano Flex'].map((t) => (
          <button key={t} className="row" onClick={() => nav.push('v_objetivo')}><span className="thumb" /><span className="tx"><div className="t">{t}</div></span><span className="chev" style={{ color: dk }}><Icon n="chevR" size={20} /></span></button>
        ))}
      </div>
    </Screen>
  )
}
export function CotaNova() {
  const nav = useNav()
  return (
    <Screen>
      <div className="appbar">
        <button className="iconbtn" style={{ color: dk }} onClick={() => nav.back()} aria-label="Voltar"><Icon n="back" /></button>
        <div className="cotahead"><span className="avatar" style={{ borderRadius: '50%' }} /><span><b>Imobiliário</b><span>Grupo 2145 - Cota 032</span></span><Icon n="caret" size={20} /></div>
        <button className="iconbtn" style={{ color: dk }} aria-label="Ocultar valores"><Icon n="eye" /></button>
      </div>
      <div className="parcel">
        <div className="pl">Parcela 1 de 190</div>
        <button className="pv" style={{ width: '100%' }} onClick={() => nav.push('v_financeiro_novo')}><b style={{ fontWeight: 500 }}><span style={{ color: '#5a6670' }}>R$</span> 520,00</b><span style={{ color: dk }}><Icon n="chevR" /></span></button>
        <div className="muted" style={{ paddingTop: 4 }}>Vence em 10/12</div>
      </div>
      <div className="shortcuts" style={{ justifyContent: 'center', paddingTop: 16 }}><button className="shortcut" onClick={() => nav.push('v_financeiro_novo')}><span className="circle"><Icon n="dollar" /></span>Financeiro</button></div>
      <div className="banner"><div className="bt"><b>Pague a primeira parcela para ativar sua cota</b>Realize o pagamento da primeira parcela até o dia 10/12 para iniciar seu consórcio.</div><Placeholder label="img" style={{ width: 132 }} /></div>
      <Dots />
      <div className="cotacard" style={{ margin: '16px 16px 24px' }}>
        <div className="small" style={{ fontWeight: 500, color: 'var(--text-2)' }}>Não contemplado</div>
        <div className="ct" style={{ marginBottom: 0, fontSize: 24 }}>Imobiliário</div>
        <div className="small muted" style={{ marginBottom: 8 }}>Grupo 2145 • Cota 032</div>
        <div className="kv"><span>Valor contratado</span><b style={{ display: 'flex', gap: 8, alignItems: 'center' }}>R$ 80.000,00<span style={{ color: dk }}><Icon n="help" size={22} /></span></b></div>
        <div className="kv"><span>Prazo</span><b style={{ display: 'flex', gap: 8, alignItems: 'center' }}>190 meses<span style={{ color: dk }}><Icon n="help" size={22} /></span></b></div>
        <KV k="Data da proposta" v="07/12/2026" />
        <div className="actions"><Btn dk block={false} onClick={() => nav.push('v_adesao')}>Realizar pagamento</Btn></div>
      </div>
    </Screen>
  )
}
export function FinanceiroNovo() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Financeiro" />
      <div className="parcel" style={{ paddingTop: 8 }}>
        <div className="pl">Parcela 1 de 190</div>
        <button className="pv" style={{ width: '100%' }} onClick={() => nav.push('v_adesao')}><b style={{ fontWeight: 500 }}><span style={{ color: '#5a6670' }}>R$</span> 520,00</b><span style={{ color: dk }}><Icon n="chevR" /></span></button>
        <div className="muted">Vence em 10/12</div>
      </div>
      <div className="shortcuts" style={{ justifyContent: 'space-around', paddingTop: 16 }}>
        <button className="shortcut" onClick={() => nav.push('v_adesao')}><span className="circle"><Icon n="barcode" /></span>Pagar</button>
        <button className="shortcut" onClick={() => nav.push('financeiro_forma')}><span className="circle"><Icon n="cardswap" /></span>Alterar forma de pagamento</button>
      </div>
      <div className="cotacard" style={{ margin: 16 }}>
        <div className="ct">Dados da cobrança</div>
        <KV k="Forma de pagamento" v="Boleto" /><KV k="Vencimento" v="Todo dia 10" /><KV k="Fundo reserva" v="2,5%" />
        <KV k="Taxa de administração" v="13%" /><KV k="Valor total pago" v="R$ 0,00" /><KV k="Saldo devedor" v="R$ 80.000,00" />
      </div>
    </Screen>
  )
}
