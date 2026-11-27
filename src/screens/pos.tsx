import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Dots, Field, Icon, InfoPage, KV, Placeholder, Row, Screen, Sheet, brl } from '../ui'

/* ============ Onboarding ============ */
export function Welcome() {
  const nav = useNav()
  return (
    <Screen
      footer={
        <>
          <Btn onClick={() => nav.push('consorcio')}>Entrar</Btn>
          <Btn kind="secondary" onClick={() => nav.push('offer')}>Conhecer o consórcio</Btn>
        </>
      }
    >
      <div style={{ height: 300, margin: '8px 16px 0' }}>
        <Placeholder label="ilustração de boas-vindas" style={{ height: '100%', borderRadius: 24 }} />
      </div>
      <h1 className="display" style={{ paddingTop: 24 }}>Bem-vindo ao Consórcio CAIXA</h1>
      <p className="sub">Simule, contrate e acompanhe sua cota em um só lugar.</p>
    </Screen>
  )
}

export function Offer() {
  const nav = useNav()
  const benefits = [
    ['gift', 'Sem juros', 'Você paga apenas a taxa de administração.'],
    ['calendar', 'Parcelas que cabem no bolso', 'Escolha o prazo e o valor ideais para você.'],
    ['trophy', 'Contemplação por sorteio ou lance', 'Participe das assembleias mensais.'],
  ]
  return (
    <Screen
      bare
      footer={
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn kind="secondary" onClick={() => nav.toast('Cartilha baixada (protótipo)')}>Baixe a cartilha</Btn>
          <Btn onClick={() => nav.push('v_objetivo')}>Simular</Btn>
        </div>
      }
    >
      <div className="img-hero">
        <Placeholder label="imagem da oferta" />
        <div className="tl">
          <button className="iconbtn round dark" onClick={() => nav.back()} aria-label="Fechar"><Icon n="close" /></button>
          <button className="iconbtn round dark" aria-label="Ajuda" onClick={() => nav.toast('Ajuda (protótipo)')}><Icon n="help" /></button>
        </div>
      </div>
      <h1 className="display" style={{ paddingTop: 20 }}>Realize seu sonho com o consórcio</h1>
      <p className="sub">Planeje a compra do seu imóvel ou veículo sem juros.</p>
      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {benefits.map(([ic, t, d]) => (
          <div key={t} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--accent)', display: 'grid', placeItems: 'center', flex: 'none' }}><Icon n={ic} /></span>
            <div style={{ fontSize: 16, lineHeight: '24px' }}><b>{t}</b><br />{d}</div>
          </div>
        ))}
      </div>
    </Screen>
  )
}

/* ============ Hub "Consórcio" (Mini App Home) ============ */
export function Consorcio() {
  const nav = useNav()
  const contracted = !!nav.store.contracted
  return (
    <Screen>
      <AppBar title="" help />
      <h1 className="display" style={{ paddingTop: 0 }}>Consórcio</h1>
      <div className="shortcuts" style={{ justifyContent: 'flex-start', paddingLeft: 16 }}>
        <button className="shortcut" onClick={() => nav.push('v_objetivo')}>
          <span className="circle"><Icon n="plus" /></span>Simular
        </button>
      </div>
      <button className="banner" onClick={() => nav.push('offer')} style={{ width: 'calc(100% - 32px)', textAlign: 'left' }}>
        <div className="bt"><b>Super Sexta | Somente hoje 31/01</b>Descontos imperdíveis na taxa de administração</div>
        <Placeholder label="banner" style={{ width: 132 }} />
      </button>
      <Dots />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 }}>
        <h2 className="sec">Minhas cotas</h2>
        <button className="btn text" onClick={() => nav.push('cotas')}>Mostrar todas</button>
      </div>
      {contracted && (
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="ct">Imobiliário</div>
          <Badge>1ª parcela pendente</Badge>
          <KV k="Grupo" v="032" />
          <KV k="Cota" v="10056" />
          <KV k="Valor do crédito" v="R$ 80.000,00" />
          <div className="actions"><Btn dk block={false} sm onClick={() => nav.push('financeiro_pagar')}>Pagar a adesão</Btn></div>
        </div>
      )}
      <div className="card" style={{ cursor: 'pointer' }} onClick={() => nav.push('cota_home')}>
        <div className="eyebrow">{nav.cota === 'contemplada' ? 'Contemplada' : 'Não contemplada'}</div>
        <div className="ct">Imobiliário</div>
        <div className="cs">Grupo 2145 · Cota 032</div>
        <div className="actions"><Btn block={false} sm>Abrir cota</Btn></div>
      </div>
      <h2 className="sec" style={{ paddingTop: 24 }}>Confira também</h2>
      <div className="grayrow" style={{ marginBottom: 24 }}>
        {['Parcela Reduzida', 'Consórcio da Gente', 'Plano Flex'].map((t) => (
          <Row key={t} title={t} icon={undefined} onClick={() => nav.push('offer')} />
        ))}
      </div>
    </Screen>
  )
}

/* ============ Lista de cotas (filtros / ordenar) ============ */
const COTAS = [
  { g: '2145', c: '032', tipo: 'Imobiliário', status: 'nao', valor: 250000, prazo: 72, pago: 39 },
  { g: '2098', c: '118', tipo: 'Veículos leves', status: 'contemplada', valor: 60000, prazo: 60, pago: 22 },
  { g: '1987', c: '054', tipo: 'Imobiliário', status: 'flex', valor: 120000, prazo: 120, pago: 8 },
]
export function Cotas() {
  const nav = useNav()
  const [f, setF] = useState('todas')
  const [sort, setSort] = useState(false)
  const [asc, setAsc] = useState(true)
  const list = COTAS.filter((c) => f === 'todas' || c.status === f).sort((a, b) => (asc ? a.valor - b.valor : b.valor - a.valor))
  const chips = [['todas', 'Todas'], ['nao', 'Não contempladas'], ['contemplada', 'Contempladas'], ['flex', 'Plano flex']]
  return (
    <Screen>
      <AppBar title="Minhas cotas" />
      <div className="chips">
        {chips.map(([k, l]) => <button key={k} className={`chip ${f === k ? 'on' : ''}`} onClick={() => setF(k)}>{l}</button>)}
      </div>
      <div className="chips" style={{ paddingTop: 8 }}>
        <button className="chip" onClick={() => setSort(true)}>Ordenar <Icon n="chevD" size={16} /></button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '16px 0' }}>
        {list.map((c) => (
          <div key={c.g} className="card" style={{ cursor: 'pointer' }} onClick={() => { nav.setCota(c.status as any); nav.push('cota_home') }}>
            <div className="eyebrow">{c.status === 'nao' ? 'Não contemplada' : c.status === 'contemplada' ? 'Contemplada' : 'Plano flex'}</div>
            <div className="ct">{c.tipo}</div>
            <div className="cs">Grupo {c.g} · Cota {c.c}</div>
            <KV k="Valor contratado" v={brl(c.valor)} />
            <KV k="Parcelas pagas" v={`${c.pago} de ${c.prazo}`} />
          </div>
        ))}
        {!list.length && <p className="sub">Nenhuma cota neste filtro.</p>}
      </div>
      {sort && (
        <Sheet title="Ordenar por" onClose={() => setSort(false)} footer={<Btn onClick={() => setSort(false)}>Aplicar</Btn>}>
          <Row title="Menor valor do crédito" chev={false} right={<span className={`radio ${asc ? 'on' : ''}`} />} onClick={() => setAsc(true)} />
          <Row title="Maior valor do crédito" chev={false} right={<span className={`radio ${!asc ? 'on' : ''}`} />} onClick={() => setAsc(false)} />
        </Sheet>
      )}
    </Screen>
  )
}

/* ============ Cota home (3 estados) ============ */
export function CotaHome() {
  const nav = useNav()
  const [more, setMore] = useState(false)
  const [sheet, setSheet] = useState<null | 'atualizado' | 'contratado'>(null)
  const st = nav.cota
  const short: [string, string, string][] = [
    ['dollar', 'Financeiro', 'financeiro'],
    st === 'contemplada' ? ['hand', 'Uso do crédito', 'uso_credito'] : ['bars', 'Lance', 'lance'],
    ['calendar', 'Assembleias', 'assembleias'],
  ]
  const extra: [string, string, string][] = [['star', 'Sortudão', 'sortudao'], ['headset', 'Solicitações', 'solicitacoes'], ['info', 'Informações', 'informacoes']]
  return (
    <Screen>
      <div className="appbar">
        <button className="iconbtn" onClick={() => nav.back()} aria-label="Voltar"><Icon n="back" /></button>
        <button className="cotahead" style={{ textAlign: 'left' }} onClick={() => nav.push('cotas')}>
          <span className="avatar" />
          <span><b>Imobiliário</b><span>Grupo 2145 - Cota 032</span></span>
          <Icon n="chevD" size={16} />
        </button>
        <button className="iconbtn" aria-label="Ocultar valores"><Icon n="eye" /></button>
      </div>
      <div className="parcel">
        <div className="pl">Parcela 40 de 72</div>
        <button className="pv" style={{ width: '100%' }} onClick={() => nav.push('financeiro_pagar')}>
          <b>R$ 1.582,98</b><span style={{ color: 'var(--primary)' }}><Icon n="chevR" /></span>
        </button>
        <div className="muted" style={{ paddingTop: 4 }}>Vence em 10/12</div>
      </div>
      <div className="shortcuts" style={{ paddingTop: 16 }}>
        {short.map(([ic, l, to]) => (
          <button key={l} className="shortcut" onClick={() => nav.push(to)}><span className="circle"><Icon n={ic} /></span>{l}</button>
        ))}
      </div>
      {more && (
        <div className="shortcuts" style={{ paddingTop: 12 }}>
          {extra.map(([ic, l, to]) => (
            <button key={l} className="shortcut" onClick={() => nav.push(to)}><span className="circle"><Icon n={ic} /></span>{l}</button>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="btn text" onClick={() => setMore(!more)} style={{ fontWeight: 700 }}>
          {more ? 'Mostrar menos' : 'Mostrar mais'} <Icon n={more ? 'chevD' : 'chevD'} size={18} />
        </button>
      </div>
      <button className="banner" onClick={() => nav.push(st === 'contemplada' ? 'uso_credito' : 'lance')} style={{ width: 'calc(100% - 32px)', textAlign: 'left' }}>
        <div className="bt">
          <b>{st === 'contemplada' ? 'Parabéns! Cota contemplada' : 'Próxima assembleia no dia 22/02'}</b>
          {st === 'contemplada' ? 'Solicite o uso do seu crédito agora mesmo.' : 'Aproveite a oportunidade para realizar uma oferta de lance, aumentando suas chances de contemplação.'}
        </div>
        <Placeholder label="img" style={{ width: 132 }} />
      </button>
      <Dots />
      <div className="card" style={{ marginTop: 8 }}>
        <div className="eyebrow">{st === 'nao' ? 'Não contemplado' : st === 'contemplada' ? 'Contemplado' : 'Plano flex'}</div>
        <div className="ct" style={{ fontSize: 24 }}>Imobiliário</div>
        <div className="cs">Grupo 2145 • Cota 032</div>
        <KV k="Valor contratado" v="R$ 250.000,00" info={() => setSheet('contratado')} />
        <KV k="Valor atualizado" v="R$ 252.000,00" link info={() => setSheet('atualizado')} />
        <KV k="Prazo" v="72 meses" />
        <KV k="Data de contratação" v="15/03/2020" />
        <div className="actions"><Btn block={false} onClick={() => nav.push('contrato')}>Detalhes do contrato</Btn></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 }}>
        <h2 className="sec" style={{ paddingTop: 24 }}>Histórico de pagamento</h2>
        <button className="btn text" onClick={() => nav.push('financeiro_historico')}>Mostrar todos</button>
      </div>
      {[39, 38].map((n, i) => (
        <div key={n} className="row" style={{ display: 'block', borderBottom: '1px solid var(--border)' }}>
          <div className="t">Parcela {n} de 72</div>
          <div className="d">Pago em 18/{12 - i}/2025</div>
        </div>
      ))}
      <div style={{ height: 16 }} />
      {sheet && (
        <Sheet title={sheet === 'atualizado' ? 'Valor atualizado' : 'Valor contratado'} onClose={() => setSheet(null)}>
          <p className="sub" style={{ padding: 16 }}>
            {sheet === 'atualizado'
              ? 'É o valor do crédito corrigido pelo índice do seu contrato, usado para o cálculo de lances e contemplação.'
              : 'É o valor do crédito definido na contratação da cota, sem correções.'}
          </p>
        </Sheet>
      )}
    </Screen>
  )
}

/* ============ Contrato ============ */
export function Contrato() {
  const nav = useNav()
  return (
    <Screen footer={<Btn kind="secondary" onClick={() => nav.toast('Contrato baixado (protótipo)')}><Icon n="download" size={18} /> Baixar contrato</Btn>}>
      <AppBar title="Detalhes do contrato" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 16 }}>
        <div className="card tight">
          <Field label="Produto">Imobiliário</Field>
          <Field label="Grupo e cota">2145 · 032</Field>
          <Field label="Valor contratado">R$ 250.000,00</Field>
          <Field label="Valor atualizado">R$ 252.000,00</Field>
          <Field label="Prazo">72 meses</Field>
          <Field label="Taxa de administração">18%</Field>
          <Field label="Data de contratação">15/03/2020</Field>
        </div>
        <h2 className="sec" style={{ paddingBottom: 0 }}>Forma de pagamento</h2>
        <div className="card tight">
          <Field label="Forma">Boleto bancário</Field>
          <Field label="Vencimento">Dia 10 de cada mês</Field>
        </div>
        <Row title="Alterar forma de pagamento" onClick={() => nav.push('financeiro_forma')} />
      </div>
    </Screen>
  )
}

/* ============ Assembleias ============ */
const ASSEMBLEIAS = [
  { d: '22/02/2026', s: 'Próxima', min: 25, max: 35, med: 29 },
  { d: '22/01/2026', s: 'Realizada', min: 24, max: 36, med: 30 },
  { d: '22/12/2025', s: 'Realizada', min: 26, max: 33, med: 28 },
]
export function Assembleias() {
  const nav = useNav()
  const [open, setOpen] = useState<number | null>(null)
  const a = open !== null ? ASSEMBLEIAS[open] : null
  return (
    <Screen>
      <AppBar title="Assembleias" />
      <div className="list">
        {ASSEMBLEIAS.map((x, i) => (
          <Row key={x.d} title={`Assembleia ${x.d}`} desc={x.s} onClick={() => setOpen(i)} />
        ))}
      </div>
      <h2 className="sec" style={{ paddingTop: 24 }}>Meus lances</h2>
      <div className="list"><Row icon="bars" title="Ver meus lances" onClick={() => nav.push('meus_lances')} /></div>
      {a && (
        <Sheet title="Detalhes da assembleia" onClose={() => setOpen(null)}>
          <div style={{ padding: '0 16px 16px' }}>
            <KV k="Data" v={a.d} />
            <KV k="Percentual mínimo" v={`${a.min}%`} />
            <KV k="Percentual máximo" v={`${a.max}%`} />
            <KV k="Percentual médio" v={`${a.med}%`} />
          </div>
        </Sheet>
      )}
    </Screen>
  )
}

/* ============ Financeiro ============ */
export function Financeiro() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Financeiro" />
      <div className="list">
        <Row icon="receipt" title="Pagamento de parcela" desc="Boleto, Pix e cartão" onClick={() => nav.push('financeiro_pagar')} />
        <Row icon="cash" title="Quitar consórcio" desc="Pague o saldo devedor" onClick={() => nav.push('financeiro_quitar')} />
        <Row icon="clock" title="Antecipar parcelas" desc="Reduza prazo ou parcela" onClick={() => nav.push('financeiro_antecipar')} />
        <Row icon="doc" title="Extrato" desc="Movimentações da cota" onClick={() => nav.push('financeiro_extrato')} />
        <Row icon="list" title="Histórico de pagamentos" onClick={() => nav.push('financeiro_historico')} />
        <Row icon="card" title="Alterar forma de pagamento" onClick={() => nav.push('financeiro_forma')} />
      </div>
    </Screen>
  )
}

export function Pagar() {
  const nav = useNav()
  const [m, setM] = useState('boleto')
  const opts: [string, string, string][] = [['boleto', 'barcode', 'Boleto'], ['pix', 'pix', 'Pix'], ['cartao', 'card', 'Cartão de crédito']]
  return (
    <Screen footer={<Btn onClick={() => nav.push('financeiro_status', { kind: 'Pagamento de parcela' })}>Pagar parcela</Btn>}>
      <AppBar title="Pagamento de parcela" />
      <div className="parcel" style={{ paddingBottom: 8 }}>
        <div className="pl">Parcela 40 de 72</div>
        <div className="pv"><b>R$ 1.582,98</b></div>
        <div className="muted">Vence em 10/12</div>
      </div>
      <h2 className="sec">Como deseja pagar?</h2>
      <div className="list">
        {opts.map(([k, ic, l]) => <Row key={k} icon={ic} title={l} chev={false} right={<span className={`radio ${m === k ? 'on' : ''}`} />} onClick={() => setM(k)} />)}
      </div>
    </Screen>
  )
}

export function Quitar() {
  const nav = useNav()
  return (
    <Screen footer={<Btn onClick={() => nav.push('financeiro_status', { kind: 'Quitação do consórcio' })}>Quitar agora</Btn>}>
      <AppBar title="Quitar consórcio" />
      <div className="alert blue"><Icon n="info" /> Quitar encerra suas obrigações com o grupo.</div>
      <div className="card tight" style={{ marginTop: 12 }}>
        <Field label="Saldo devedor">R$ 98.450,00</Field>
        <Field label="Parcelas restantes">33</Field>
        <Field label="Desconto na quitação">R$ 1.200,00</Field>
        <Field label="Total a pagar">R$ 97.250,00</Field>
      </div>
    </Screen>
  )
}

export function Antecipar() {
  const nav = useNav()
  const [q, setQ] = useState(3)
  return (
    <Screen footer={<Btn onClick={() => nav.push('financeiro_status', { kind: 'Antecipação de parcelas' })}>Continuar</Btn>}>
      <AppBar title="Antecipar parcelas" />
      <h1 className="display">Quantas parcelas deseja antecipar?</h1>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: 24 }}>
        <button className="iconbtn" style={{ border: '1px solid var(--border)' }} onClick={() => setQ(Math.max(1, q - 1))} aria-label="Menos">−</button>
        <div style={{ fontSize: 52, fontWeight: 500, minWidth: 80, textAlign: 'center' }}>{q}</div>
        <button className="iconbtn" style={{ border: '1px solid var(--border)' }} onClick={() => setQ(Math.min(24, q + 1))} aria-label="Mais">+</button>
      </div>
      <div className="card tight">
        <Field label="Valor por parcela">R$ 1.582,98</Field>
        <Field label="Total a pagar">{brl(1582.98 * q)}</Field>
      </div>
    </Screen>
  )
}

export function Extrato() {
  const rows = [['Pagamento parcela 39', '18/12/2025', '- R$ 1.582,98'], ['Pagamento parcela 38', '18/11/2025', '- R$ 1.582,98'], ['Reajuste anual', '01/05/2025', '+ R$ 2.000,00'], ['Pagamento parcela 37', '18/10/2025', '- R$ 1.560,10']]
  return (
    <Screen>
      <AppBar title="Extrato" />
      <div className="list">
        {rows.map(([t, d, v]) => (
          <div key={t + d} className="row"><div className="tx"><div className="t">{t}</div><div className="d">{d}</div></div><b>{v}</b></div>
        ))}
      </div>
    </Screen>
  )
}

export function Historico() {
  const nav = useNav()
  const list = Array.from({ length: 8 }, (_, i) => 39 - i)
  return (
    <Screen>
      <AppBar title="Histórico de pagamentos" />
      <div className="list">
        {list.map((n, i) => (
          <Row key={n} title={`Parcela ${n} de 72`} desc={`Pago em 18/${String(12 - i > 0 ? 12 - i : 12 - i + 12).padStart(2, '0')}/${12 - i > 0 ? 2025 : 2024}`} onClick={() => nav.push('financeiro_status', { kind: `Parcela ${n}` })} />
        ))}
      </div>
    </Screen>
  )
}

export function StatusPagamento() {
  const nav = useNav()
  const kind = nav.current.params.kind ?? 'Pagamento'
  return (
    <Screen
      footer={
        <>
          <Btn onClick={() => nav.popTo('cota_home')}>Voltar para a cota</Btn>
          <Btn kind="secondary" onClick={() => nav.toast('Comprovante compartilhado (protótipo)')}>Compartilhar comprovante</Btn>
        </>
      }
    >
      <AppBar onClose />
      <div className="hero-badge"><Icon n="check" size={64} /></div>
      <h1 className="display" style={{ textAlign: 'center' }}>{kind} realizado</h1>
      <div className="card tight" style={{ marginTop: 8 }}>
        <Field label="Status">Confirmado</Field>
        <Field label="Data">18/12/2025</Field>
      </div>
    </Screen>
  )
}

export function FormaPagamento() {
  const nav = useNav()
  const [m, setM] = useState('boleto')
  const [done, setDone] = useState(false)
  return (
    <Screen footer={<Btn onClick={() => setDone(true)}>Salvar</Btn>}>
      <AppBar title="Alterar forma de pagamento" />
      <div className="list">
        {[['boleto', 'Boleto bancário'], ['debito', 'Débito em conta'], ['cartao', 'Cartão de crédito']].map(([k, l]) => (
          <Row key={k} title={l} chev={false} right={<span className={`radio ${m === k ? 'on' : ''}`} />} onClick={() => setM(k)} />
        ))}
      </div>
      {done && (
        <Sheet title="Forma alterada" onClose={() => nav.back()} footer={<Btn onClick={() => nav.back()}>Ok</Btn>}>
          <p className="sub" style={{ padding: 16 }}>A nova forma de pagamento vale a partir da próxima parcela.</p>
        </Sheet>
      )}
    </Screen>
  )
}

/* ============ Informações ============ */
export function Informacoes() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Informações" />
      <div className="textfield" style={{ borderRadius: 999, background: 'var(--surface)', borderColor: 'transparent', flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 40 }}>
        <Icon n="search" /><input placeholder="Buscar" aria-label="Buscar" />
      </div>
      <div className="list" style={{ marginTop: 8 }}>
        {['Produtos e serviços', 'Informação do produto contratado', 'Área do cliente', 'Representante de grupo'].map((t) => (
          <Row key={t} title={t} chev={false} onClick={() => nav.push('info_page', { title: t })} />
        ))}
      </div>
    </Screen>
  )
}
export function InfoGeneric() {
  const nav = useNav()
  return (
    <InfoPage title={nav.current.params.title ?? 'Informação'}>
      <p>Conteúdo informativo sobre o tema selecionado. Substitua pelo texto oficial do Figma quando disponível.</p>
    </InfoPage>
  )
}
