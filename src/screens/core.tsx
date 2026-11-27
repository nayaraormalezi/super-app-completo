import { ReactNode, useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Dialog, Dots, Feedback, Icon, InfoPage, KV, Placeholder, Row, Screen, Seg, Sheet } from '../ui'

/* ============ Onboarding (carrossel 4 slides) ============ */
const SLIDES = [
  { bg: '#d35f0a', title: 'Seu consórcio, em um só lugar', text: 'Aqui você acompanha tudo sobre o seu consórcio de forma simples: pagamentos, assembleias, lances e, quando chegar o momento, o uso do seu crédito.', mock: 'Mockup: home Consórcio · Minhas cotas' },
  { bg: '#2d6e78', title: 'Saiba sempre como está sua cota', text: 'Veja se suas parcelas estão em dia, acompanhe as assembleias e fique por dentro das oportunidades de lance, tudo em um único ambiente.', mock: 'Mockup: tela Financeiro' },
  { bg: '#0033ff', title: 'Avisamos quando seu crédito for contemplado', text: 'Quando sua cota for contemplada, você verá a confirmação aqui e poderá acompanhar os próximos passos para utilizar o seu crédito com tranquilidade.', mock: 'Mockup: Crédito para utilização' },
  { bg: '#d35f0a', title: 'Apoio sempre que precisar', text: 'Em caso de dúvidas, você pode acessar materiais, consultar informações importantes ou falar com a CAIXA diretamente pelo app.', mock: 'Mockup: Dúvidas frequentes' },
]
export function Onboarding() {
  const nav = useNav()
  const [i, setI] = useState(0)
  const s = SLIDES[i]
  const last = i === SLIDES.length - 1
  return (
    <>
      <div className="scroll">
        <div className="ob-top" style={{ background: s.bg }}>
          <div className="statusbar ob-statusbar"><span>9:30</span><span className="sig">▾ ◢ ▮</span></div>
          <span className="shape" style={{ width: 520, height: 300, left: -80, top: 60 }} />
          <span className="shape" style={{ width: 520, height: 300, left: -80, top: 290 }} />
          <div className="ob-bar">
            <button className="circ" aria-label="Voltar" onClick={() => (i ? setI(i - 1) : nav.back())}><Icon n="back" /></button>
            <span className="pill">Consórcio</span>
          </div>
          <div className="mock">{s.mock}<br />(exportar imagem do Figma)</div>
        </div>
        <div className="ob-title">{s.title}</div>
        <p className="sub" style={{ color: 'var(--text)' }}>{s.text}</p>
      </div>
      <div className="ob-foot">
        <div className="ob-dots">{SLIDES.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>
        {last
          ? <button className="btn primary dk" onClick={() => nav.reset('consorcio')}>Continuar</button>
          : <button className="btn text" style={{ color: 'var(--primary-dark)', fontSize: 16 }} onClick={() => setI(i + 1)}>Próximo</button>}
      </div>
      <div className="homebar"><i /></div>
    </>
  )
}

/* ============ Dados das cotas ============ */
type Cota = { tipo: string; badges: [string, ('red' | undefined)?][]; grupo: string; cota: string; label: string; valor: string; status: 'contemplada' | 'nao' }
export const COTAS: Cota[] = [
  { tipo: 'Imobiliário', badges: [['Contemplado']], grupo: '032', cota: '032', label: 'Valor disponível para uso', valor: 'R$ 250.000,00', status: 'contemplada' },
  { tipo: 'Veículos Leves', badges: [['Contemplado'], ['Pagar lance']], grupo: '032', cota: '10800', label: 'Valor disponível para uso', valor: 'R$ 250.000,00', status: 'contemplada' },
  { tipo: 'Imobiliário', badges: [['Não contemplado'], ['Em atraso', 'red']], grupo: '032', cota: '10050', label: 'Valor atualizado', valor: 'R$ 220.000,00', status: 'nao' },
  { tipo: 'Imobiliário', badges: [['Contemplado'], ['Em aberto']], grupo: '032', cota: '10059', label: 'Valor atualizado', valor: 'R$ 220.000,00', status: 'contemplada' },
  { tipo: 'Imobiliário', badges: [['Contemplado'], ['Quitado']], grupo: '032', cota: 'Cota', label: 'Valor disponível para uso', valor: 'Resgatado', status: 'contemplada' },
]
function CotaCard({ c, cta = 'Abrir detalhamento', style }: { c: Cota; cta?: string; style?: React.CSSProperties }) {
  const nav = useNav()
  return (
    <div className="cotacard" style={style}>
      <div className="ct">{c.tipo}</div>
      <div className="badges">{c.badges.map(([b, t]) => <Badge key={b} tone={t}>{b}</Badge>)}</div>
      <KV k="Grupo" v={c.grupo} />
      <KV k="Cota" v={c.cota} />
      <KV k={c.label} v={c.valor} />
      <div className="actions"><Btn block={false} onClick={() => { nav.setCota(c.status); nav.push('cota_home') }}>{cta}</Btn></div>
    </div>
  )
}

/* ============ Home Consórcio (Mini App Home) ============ */
export function Consorcio() {
  const nav = useNav()
  const contracted = !!nav.store.contracted
  return (
    <Screen>
      <AppBar right={<button className="iconbtn" aria-label="Informações" onClick={() => nav.push('info_valores')}><Icon n="info" /></button>} />
      <h1 className="display" style={{ paddingTop: 0 }}>Consórcio</h1>
      <div className="shortcuts" style={{ justifyContent: 'flex-start', gap: 16, paddingLeft: 16 }}>
        <button className="shortcut" onClick={() => nav.push('v_objetivo')}><span className="circle"><Icon n="plus" /></span>Simular</button>
        <button className="shortcut" onClick={() => nav.push('faq_cotas')}><span className="circle"><Icon n="help" /></span>Dúvidas frequentes</button>
      </div>
      <div className="banner">
        <div className="bt"><b>Super Sexta | Somente hoje 31/01</b>Descontos imperdíveis na taxa de administração</div>
        <Placeholder label="banner" style={{ width: 132 }} />
      </div>
      <Dots />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 8 }}>
        <h2 className="sec">Minhas cotas</h2>
        <button className="btn text" style={{ fontWeight: 700 }} onClick={() => nav.push('cotas')}>Mostrar todas</button>
      </div>
      <div className="hscroll">
        {contracted && (
          <div className="cotacard" style={{ width: 288 }}>
            <div className="ct">Imobiliário</div>
            <div className="badges"><Badge>1ª parcela pendente</Badge></div>
            <KV k="Grupo" v="032" /><KV k="Cota" v="10056" /><KV k="Valor do crédito" v="R$ 80.000,00" />
            <div className="actions"><Btn dk block={false} onClick={() => nav.push('v_cota_nova')}>Pagar a adesão</Btn></div>
          </div>
        )}
        {COTAS.map((c, i) => <CotaCard key={i} c={c} style={{ width: 288 }} />)}
      </div>
      <h2 className="sec" style={{ paddingTop: 24 }}>Confira também</h2>
      <div className="grayrow" style={{ marginBottom: 24 }}>
        {['Parcela Reduzida', 'Consórcio da Gente', 'Plano Flex'].map((t) => (
          <button key={t} className="row" onClick={() => nav.push('v_objetivo')}>
            <span className="thumb" /><span className="tx"><div className="t">{t}</div></span><span className="chev"><Icon n="chevR" size={20} /></span>
          </button>
        ))}
      </div>
    </Screen>
  )
}

/* ============ Minhas cotas (lista / vazio / filtros / ordenar) ============ */
export function Cotas() {
  const nav = useNav()
  const f: string[] = nav.store.filtros ?? []
  const [sort, setSort] = useState(false)
  const [sel, setSel] = useState<number | null>(null)
  const list = COTAS.filter((c) => !f.length || (f.includes('Contempladas') && c.status === 'contemplada') || (f.includes('Não contempladas') && c.status === 'nao'))
  const empty = f.includes('Cancelada')
  return (
    <Screen>
      <AppBar title="Minhas cotas" right={<>
        <button className="iconbtn" aria-label="Buscar" onClick={() => nav.toast('Busca (protótipo)')}><Icon n="search" /></button>
        <button className="iconbtn" aria-label="Informações" onClick={() => nav.push('info_valores')}><Icon n="info" /></button>
      </>} />
      <div style={{ display: 'flex', gap: 8, padding: '4px 16px 16px' }}>
        <button className="chipdd" onClick={() => nav.push('filtros')}><Icon n="filter" size={18} /> Filtrar <Icon n="caret" size={16} /></button>
        <button className="chipdd" onClick={() => setSort(true)}><Icon n="sort" size={18} /> Ordenar <Icon n="caret" size={16} /></button>
      </div>
      {empty ? (
        <div className="empty">
          <Icon n="search" size={28} />
          <b>Nenhum resultado encontrado</b>
          <p>Tente buscar por outros termos ou ajustar os filtros aplicados.</p>
          <button className="btn text" style={{ fontWeight: 700 }} onClick={() => nav.setStore({ filtros: [] })}><Icon n="refresh" size={18} /> Atualizar 30s</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '0 16px 24px' }}>
          {list.map((c, i) => <CotaCard key={i} c={c} />)}
        </div>
      )}
      {sort && (
        <Sheet title="Ordenar por" onClose={() => setSort(false)} footer={<><Btn kind="secondary" onClick={() => { setSel(null); setSort(false) }}>Limpar filtro</Btn><Btn onClick={() => setSort(false)}>Aplicar filtro</Btn></>}>
          <div className="list">
            {['Valor disponível', 'Valor atualizado', 'Data de contratação', 'Tipo de produto', 'Status de pagamento'].map((t, k) => (
              <Row key={t} icon="cash" title={t} desc={k % 2 ? 'Do menor para o maior' : 'Do maior para o menor'} check={sel === k} chev={false} onClick={() => setSel(k)} />
            ))}
          </div>
        </Sheet>
      )}
    </Screen>
  )
}

export function Filtros() {
  const nav = useNav()
  const [sel, setSel] = useState<string[]>(nav.store.filtros ?? [])
  const [val, setVal] = useState(50)
  const t = (x: string) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x])
  const sec = (title: string, items: string[]) => (
    <div className="fsec">
      <div className="fh">{title}<span style={{ color: 'var(--primary)' }}><Icon n="collapse" size={20} /></span></div>
      <div className="fc">{items.map((x) => <button key={x} className={`fchip ${sel.includes(x) ? 'on' : ''}`} onClick={() => t(x)}>{sel.includes(x) && <Icon n="check" size={16} />}{x}</button>)}</div>
    </div>
  )
  const valor = Math.round(val * 5000).toLocaleString('pt-BR', { minimumFractionDigits: 2 })
  return (
    <Screen footer={<><Btn kind="secondary" onClick={() => setSel([])}>Limpar filtros</Btn><Btn dk onClick={() => { nav.setStore({ filtros: sel }); nav.back() }}>Aplicar filtros</Btn></>}>
      <AppBar title="Filtros" onClose />
      {sec('Cotas', ['Contempladas', 'Não contempladas'])}
      {sec('Tipo de produto', ['Veículos leves', 'Imobiliário', 'Veículos pesados'])}
      {sec('Status de pagamento', ['Em atraso', 'Em aberto', 'Quitado'])}
      {sec('Status da cota', ['Cancelada'])}
      {!sel.includes('Contempladas') && (
        <div className="fsec">
          <div className="fh">Valor atualizado<span style={{ color: 'var(--primary)' }}><Icon n="collapse" size={20} /></span></div>
          <b style={{ fontSize: 16 }}>R$ {valor}</b>
          <input className="slider" type="range" min={0} max={100} value={val} onChange={(e) => setVal(+e.target.value)} style={{ ['--p' as any]: `${val}%` }} aria-label="Valor atualizado" />
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-2)' }}><span>Min</span><span>Máx</span></div>
        </div>
      )}
    </Screen>
  )
}

export const InfoValores = () => (
  <InfoPage title="Informações" share>
    <p style={{ color: 'var(--text)' }}>Entenda a diferença entre os valores apresentados.</p>
    <ol style={{ color: 'var(--text)' }}>
      <li>Valor atualizado<br />É o valor do crédito no momento, considerando os reajustes previstos em contrato.</li>
      <li>Valor disponível para uso<br />É o valor do crédito disponível para a compra do bem para as cotas contempladas. Esse valor já considera o valor da carta no momento da contemplação, pagamentos realizados (como lance embutido) e eventuais rendimentos.</li>
    </ol>
    <div style={{ margin: '0 -16px' }}><Feedback /></div>
  </InfoPage>
)

export const FaqCotas = () => (
  <InfoPage title="Como encontro minhas cotas de consórcio?" share>
    <p style={{ color: 'var(--text)' }}>As cotas adquiridas a partir de 22 de agosto de 2021 ficam disponíveis no aplicativo e na área logada, em “Minhas Cotas”. Caso você tenha comprado uma cota recentemente, é necessário realizar o pagamento do boleto em até 3 dias. Após a compensação, sua cota deve aparecer automaticamente nessa área.</p>
    <p style={{ color: 'var(--text)' }}>Se você adquiriu sua cota antes do dia 22 de agosto de 2021, esse recurso não ficará disponível para você. É necessário entrar em contato com a Central de Atendimento pelo telefone: 0800 272 2021.</p>
  </InfoPage>
)

/* ============ Home da cota ============ */
function CreditoCard({ stacked }: { stacked?: boolean }) {
  const nav = useNav()
  return (
    <div className="cotacard">
      <div className="ct" style={{ marginBottom: 0 }}>Crédito para utilização</div>
      <div className="small muted" style={{ marginBottom: 8 }}>Valor disponível para você resgatar</div>
      {stacked ? <div className="kvstack"><span>Valor disponível para uso</span><b>R$ 260.000,00<button className="ib" style={{ color: 'var(--primary)' }} onClick={() => nav.push('info_valores')} aria-label="Info"><Icon n="info" size={22} /></button></b></div> :
      <div className="kv"><span>Valor disponível para uso</span><b style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--primary)' }}>R$ 255.000,00<button className="ib" onClick={() => nav.push('info_valores')} aria-label="Info"><Icon n="info" size={22} /></button></b></div>}
      <div className="kvstack"><span>Valor no momento da contemplação</span><b>{stacked ? 'R$ 255.000,00' : 'R$ 250.000,00'}<button className="ib" style={{ color: 'var(--primary)' }} onClick={() => nav.push('info_valores')} aria-label="Info"><Icon n="info" size={22} /></button></b></div>
      <KV k="Lance embutido" v="- R$ 10.000,00" />
      <KV k="Outros pagamentos realizados" v="- R$ 0,00" />
      <KV k="Rendimentos" v="R$ 15.000,00" />
      <div className="actions"><Btn block={false} onClick={() => nav.push('uso_credito')}>Utilizar crédito</Btn></div>
    </div>
  )
}

export function CotaHome() {
  const nav = useNav()
  const cont = nav.cota === 'contemplada'
  const [more, setMore] = useState(false)
  const [sheet, setSheet] = useState<null | string>(null)
  const sc = (ic: string, l: string, to: string) => <button key={l} className="shortcut" onClick={() => nav.push(to)}><span className="circle"><Icon n={ic} /></span>{l}</button>
  return (
    <Screen>
      <div className="appbar">
        <button className="iconbtn" onClick={() => nav.back()} aria-label="Voltar"><Icon n="back" /></button>
        <button className="cotahead" style={{ textAlign: 'left' }} onClick={() => nav.push('cotas')}>
          <span className="avatar" style={{ borderRadius: '50%' }} />
          <span><b>Imobiliário</b><span>Grupo 2145 - Cota 032</span></span>
          <Icon n="caret" size={20} />
        </button>
        <button className="iconbtn" aria-label="Ocultar valores"><Icon n="eye" /></button>
      </div>
      <div className="parcel">
        <div className="pl">Parcela {cont ? '60' : '40'} de 72</div>
        <button className="pv" style={{ width: '100%' }} onClick={() => nav.push('financeiro')}>
          <b>R$ 1.582,98</b>{!cont && <span style={{ color: 'var(--primary)' }}><Icon n="chevR" /></span>}
        </button>
        {!cont && <div className="muted" style={{ paddingTop: 4 }}>Vence em 10/12</div>}
      </div>
      <div className="shortcuts" style={{ paddingTop: 16 }}>
        {sc('dollar', 'Financeiro', 'financeiro')}
        {sc('chart', cont ? 'Lances' : 'Lance', 'lance')}
        {sc('calendar', 'Assembleias', 'assembleias')}
      </div>
      {more && <div className="shortcuts" style={{ paddingTop: 12 }}>
        {sc('headset', 'Solicitações', 'solicitacoes')}
        {sc('doc', 'Contrato', 'contrato')}
        {sc('clover', 'Sortudão', 'offer')}
      </div>}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
        <button className="btn text" onClick={() => setMore(!more)} style={{ fontWeight: 700, fontSize: 16 }}>
          {more ? 'Mostrar menos' : 'Mostrar mais'} <Icon n={more ? 'chevU' : 'chevD'} size={20} />
        </button>
      </div>
      <button className="banner" style={{ width: 'calc(100% - 32px)', textAlign: 'left', marginTop: 4 }} onClick={() => nav.push(cont ? 'uso_credito' : 'lance')}>
        <div className="bt">
          <b>{cont ? 'Solicite o uso do crédito!' : 'Próxima assembleia no dia 22/02'}</b>
          {cont ? 'Siga as orientações necessárias para a liberação.' : 'Aproveite a oportunidade para realizar uma oferta de lance, aumentando suas chances de contemplação.'}
        </div>
        <Placeholder label="img" style={{ width: 132 }} />
      </button>
      <Dots />
      {cont ? (
        <div className="strip" style={{ marginTop: 16 }}><div className="sh">Contemplado</div><CreditoCard /></div>
      ) : (
        <div className="cotacard" style={{ margin: '16px 16px 0' }}>
          <div className="small" style={{ fontWeight: 500, color: 'var(--text-2)' }}>Não contemplado</div>
          <div className="ct" style={{ marginBottom: 0 }}>Imobiliário</div>
          <div className="small muted" style={{ marginBottom: 8 }}>Grupo 2145 • Cota 032</div>
          <div className="kv"><span>Valor contratado</span><b style={{ display: 'flex', gap: 8, alignItems: 'center' }}>R$ 250.000,00<button className="ib" onClick={() => setSheet('contratado')}><Icon n="info" size={22} /></button></b></div>
          <div className="kv"><span>Valor atualizado</span><b style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--primary-dark)' }}>R$ 252.000,00<button className="ib" onClick={() => nav.push('info_valores')}><Icon n="help" size={22} /></button></b></div>
          <KV k="Prazo" v="72 meses" />
          <KV k="Data de contratação" v="15/03/2020" />
          <div className="actions"><Btn block={false} onClick={() => nav.push('contrato')}>Detalhes do contrato</Btn></div>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '24px 8px 8px 16px' }}>
        <b style={{ fontSize: 18, lineHeight: '28px', maxWidth: 160 }}>Histórico de {cont ? 'Pagamento' : 'pagamento'}</b>
        <button className="btn text" style={{ fontWeight: 700, fontSize: 16 }} onClick={() => nav.push('financeiro_historico')}>Mostrar todos</button>
      </div>
      <div className="list" style={{ borderTop: 0 }}>
        {(cont ? [['59', '10/01/2026'], ['58', '10/12/2025']] : [['39', '18/12/2025'], ['38', '18/11/2025']]).map(([n, d]) => (
          <Row key={n} title={`Parcela ${n} de 72`} desc={`Pago em ${d}`} chev={cont} onClick={() => cont && nav.push('financeiro_status', { kind: `Parcela ${n}` })} />
        ))}
      </div>
      {sheet && (
        <Sheet title="Valor contratado" onClose={() => setSheet(null)}>
          <p className="sub" style={{ padding: 16 }}>É o valor do crédito definido na contratação da cota, sem correções.</p>
        </Sheet>
      )}
    </Screen>
  )
}

/* ============ Contrato ============ */
export function Contrato() {
  const nav = useNav()
  const cont = nav.cota === 'contemplada'
  return (
    <Screen>
      <AppBar title="Contrato" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '12px 0 16px' }}>
        {cont && <div style={{ padding: '0 16px' }}><CreditoCard stacked /></div>}
        <div className="strip">
          <div className="sh">{cont ? 'Contemplado' : 'Não contemplado'}</div>
          <div className="cotacard" style={{ minHeight: 420 }}>
            <div className="ct" style={{ marginBottom: 0 }}>Imobiliário</div>
            <div className="small muted" style={{ marginBottom: 8 }}>Grupo 2145 • Cota 032</div>
            <KV k="Crédito contratado" v="R$ 250.000,00" />
            <KV k="Prazo" v="72 meses" />
            <KV k="Data de contratação" v="15/03/2020" />
            <KV k="Encerramento do grupo" v="15/03/2026" />
            <KV k="Lance embutido" v="Não permite" />
            <KV k="Taxa de administração" v="13%" />
          </div>
        </div>
        <b style={{ fontSize: 18, padding: '8px 16px 0' }}>Documentos</b>
        <button className="dlrow" onClick={() => nav.toast('Contrato baixado (protótipo)')}>Baixar contrato<span style={{ color: 'var(--primary)' }}><Icon n="download" /></span></button>
      </div>
    </Screen>
  )
}

/* ============ Sortudão (Offer) ============ */
export function Offer() {
  const nav = useNav()
  return (
    <Screen bare footer={<><Btn onClick={() => nav.toast('Regulamento baixado (protótipo)')}>Baixar regulamento</Btn><div className="small muted" style={{ textAlign: 'center', fontSize: 12, lineHeight: '18px' }}>Limitado a um prêmio por CPF/CNPJ.<br />Para mais informações, acesse o regulamento.</div></>}>
      <div className="offer-hero">
        <Placeholder label="mascote Sortudão (exportar do Figma)" style={{ position: 'absolute', inset: 0, border: 0, background: 'transparent', color: '#fff' }} />
        <div className="statusbar" style={{ position: 'absolute', top: 0, left: 0, right: 0, color: '#fff' }}><span>9:30</span><span className="sig" style={{ color: '#fff' }}>▾ ◢ ▮</span></div>
        <div className="tl2">
          <button className="iconbtn round" onClick={() => nav.back()} aria-label="Fechar"><Icon n="close" /></button>
          <button className="iconbtn round" aria-label="Ajuda" onClick={() => nav.toast('Ajuda (protótipo)')}><Icon n="help" /></button>
        </div>
      </div>
      <h1 className="display" style={{ paddingTop: 24, fontSize: 26, lineHeight: '36px' }}>Você está concorrendo ao Consórcio Sortudão!</h1>
      <p className="sub" style={{ paddingBottom: 16 }}>O resultado será divulgado após o sorteio e a validação das informações, conforme previsto no regulamento da campanha.</p>
      {([['award', 'Premiação', <>1 Prêmio de R$ 250.000,00<br />e 10 Prêmios de R$ 15.000,00</>], ['calendar', 'Data do sorteio', '28/02/2026'], ['clover', 'Seu número da sorte', '2329']] as [string, string, ReactNode][]).map(([ic, t, d]) => (
        <div key={t} className="ben"><span className="bc"><Icon n={ic} /></span><div className="bt2"><b>{t}</b>{d}</div></div>
      ))}
    </Screen>
  )
}

/* ============ Assembleias ============ */
export function Assembleias() {
  const nav = useNav()
  const [dlg, setDlg] = useState(false)
  const [out, setOut] = useState(false)
  const sc = (ic: string, l: ReactNode, to: string) => <button className="shortcut" style={{ width: 84 }} onClick={() => nav.push(to)}><span className="circle"><Icon n={ic} /></span>{l}</button>
  return (
    <Screen>
      <AppBar title="Assembleias" />
      <div className="shortcuts" style={{ justifyContent: 'space-between', padding: '8px 12px 0' }}>
        {sc('chart', <>Histórico de<br />Lances</>, 'assembleia_historico')}
        {sc('clipCheck', 'Resultados', 'assembleia_resultados')}
        {sc('docSearch', 'Atas', 'assembleia_atas')}
        {sc('calendar', 'Calendário', 'assembleia_calendario')}
      </div>
      <div className="cotacard" style={{ margin: 16 }}>
        <div className="ct" style={{ marginBottom: 0 }}>Próximas assembleias</div>
        <div className="small muted" style={{ marginBottom: 8 }}>{out ? 'Você não participará da próxima assembleia' : 'Você já está participando da próxima assembleia'}</div>
        <KV k="Fevereiro" v="19/02/2026" />
        <KV k="Março" v="17/03/2026" />
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <Btn kind="secondary" onClick={() => (out ? setOut(false) : setDlg(true))}>{out ? 'Participar' : 'Não participar'}</Btn>
          <Btn onClick={() => nav.push('lance')}>Ofertar lance</Btn>
        </div>
      </div>
      <h2 className="sec" style={{ paddingTop: 16 }}>Entenda sobre as assembleias</h2>
      <div className="hscroll" style={{ paddingBottom: 24 }}>
        <button className="mediacard" style={{ textAlign: 'left' }} onClick={() => nav.push('assembleia_etapas')}><div className="ph2" /><div className="mc"><b>Artigo</b>Etapas da assembleia</div></button>
        <button className="mediacard" style={{ textAlign: 'left' }} onClick={() => nav.toast('Vídeo (protótipo)')}><div className="ph2" /><div className="mc"><b style={{ fontSize: 13 }}>Vídeo</b>Como funciona as assembleias?</div></button>
      </div>
      {dlg && (<Dialog title="Você tem certeza que não quer participar da assembleia?" text="Se você não participar, você perde a sua chance de ser contemplado nesta assembleia." onCancel={() => setDlg(false)} onConfirm={() => { setOut(true); setDlg(false) }} />)}
    </Screen>
  )
}

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
export function HistoricoLances() {
  const [t, setT] = useState<'min' | 'max'>('min')
  const min = [10, 5, 10, 5, 10, 15, 20, 25, 30, 35, 40, 45]
  const max = [50, 75, 60, 75, 70, 55, 80, 75, 60, 85, 70, 65]
  const v = t === 'min' ? min : max
  return (
    <Screen>
      <AppBar title="Histórico de lances livres" />
      <Seg value={t} onChange={setT} options={[['min', 'Lance mínimo'], ['max', 'Lance máximo']]} />
      <div className="tablecard">
        {MESES.map((m, i) => ({ m, p: v[i] })).reverse().map(({ m, p }) => <div key={m} className="tr"><span>{m} 2025</span><span>{p}%</span></div>)}
      </div>
      <p className="sub" style={{ padding: 16, fontSize: 14, lineHeight: '24px' }}>Os valores acima são porcentagens referentes aos últimos 12 meses.</p>
    </Screen>
  )
}

export function Resultados() {
  const [t, setT] = useState<'s' | 'f' | 'l'>('s')
  const [open, setOpen] = useState(true)
  const [mes, setMes] = useState(8)
  const [sheet, setSheet] = useState(false)
  const [draft, setDraft] = useState(8)
  const data = { s: ['1 cota contemplada', 'Cota 354'], f: ['2 cotas contempladas', 'Cota 354, Cota 355'], l: ['12 cotas contempladas', Array.from({ length: 12 }, (_, i) => `Cota ${354 + i}`).join(', ')] }[t]
  return (
    <Screen>
      <AppBar title="Resultado das assembleias" />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 8px 12px 16px' }}>
        <b style={{ fontSize: 18 }}>{MESES[mes]} 2025</b>
        <button className="btn text" style={{ fontWeight: 700 }} onClick={() => { setDraft(mes); setSheet(true) }}>Selecionar mês</button>
      </div>
      <div className="tablecard">
        <div className="tr"><span style={{ color: 'var(--text)' }}>Data realizada</span><span>20/{String(mes + 1).padStart(2, '0')}/2025</span></div>
        <div className="tr"><span style={{ color: 'var(--text)' }}>Assembleia</span><span>47 de 80</span></div>
        <div className="tr"><span style={{ color: 'var(--text)' }}>Participantes</span><span>1000</span></div>
        <div className="tr"><span style={{ color: 'var(--text)', maxWidth: 110 }}>Prazo remanescente</span><span>31 meses</span></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 16px 0' }}>
        <b style={{ fontSize: 18 }}>Cotas contempladas</b><span className="small muted">{MESES[mes].slice(0, 3)}/2025</span>
      </div>
      <Seg three value={t} onChange={setT} options={[['s', 'Sorteio'], ['f', 'Lance fixo'], ['l', 'Lance livre']]} />
      <div className="accordion" style={{ marginBottom: 24 }}>
        <button className="ah" onClick={() => setOpen(!open)}>{data[0]}<Icon n={open ? 'chevU' : 'chevD'} size={20} /></button>
        {open && <div className="ab">
          <div style={{ fontSize: 16, lineHeight: '24px' }}>{data[1]}</div>
          <div className="infobox"><span style={{ color: 'var(--primary-dark)' }}><Icon n="info" /></span><div><b>Importante</b>Ainda está acontecendo a chamada reserva.</div></div>
        </div>}
      </div>
      {sheet && (
        <Sheet title="Selecionar assembleia" onClose={() => setSheet(false)}>
          <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 18, padding: '20px 0 12px' }}>Selecione o mês</div>
          <div className="monthgrid">{MESES.map((m, i) => <button key={m} className={draft === i ? 'on' : ''} style={i === 7 ? { color: 'var(--text-3)' } : undefined} onClick={() => setDraft(i)}>{m}</button>)}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 16px 8px' }}>
            <button className="btn text" style={{ fontWeight: 700, padding: 0 }} onClick={() => setDraft(8)}>Limpar</button>
            <span><button className="btn text" style={{ fontWeight: 700 }} onClick={() => setSheet(false)}>Cancelar</button><button className="btn primary" onClick={() => { setMes(draft); setSheet(false) }}>OK</button></span>
          </div>
        </Sheet>
      )}
    </Screen>
  )
}

export function Atas() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Ata das assembleias" />
      <b style={{ display: 'block', fontSize: 18, padding: '24px 16px 8px' }}>Baixe as últimas atas</b>
      <div className="list">
        {['15/02/2026', '15/01/2026', '15/12/2025'].map((d) => (
          <Row key={d} title={d} desc="Ata da assembleia" chev={false} right={<span style={{ color: 'var(--primary)' }}><Icon n="download" /></span>} onClick={() => nav.toast('Ata baixada (protótipo)')} />
        ))}
      </div>
    </Screen>
  )
}

function TL({ items, current }: { items: { ic: string; t: string; d: ReactNode; s?: ReactNode }[]; current?: number }) {
  return (
    <div className="timeline">
      {items.map((x, i) => (
        <div key={x.t} className="tl">
          <div className="tc">
            {i === current ? <span className="tcircle cur"><span style={{ width: 14, height: 14, border: '2px solid var(--primary)', borderRadius: '50%' }} /></span> : <span className="tcircle"><Icon n={x.ic} size={20} /></span>}
            <span className={`tline ${i === current ? 'cur' : ''}`} />
          </div>
          <div className="tb"><b className={i === current ? 'cur' : ''}>{x.t}</b><div style={{ fontSize: 15, padding: '6px 0' }}>{x.d}</div>{x.s && <small>{x.s}</small>}</div>
        </div>
      ))}
    </div>
  )
}

export function Calendario() {
  const [all, setAll] = useState(false)
  const base = [
    { ic: 'home', t: 'Assembleia de Janeiro', d: '15/01', s: 'Limite para oferta de lance: 12/01' },
    { ic: 'home', t: 'Assembleia de Fevereiro', d: '15/02', s: 'Limite para oferta de lance: 12/02' },
    { ic: 'home', t: 'Assembleia de Março', d: '15/03', s: <>Limite para oferta de lance: 12/03<br />Chamada reserva: 20/03</> },
  ]
  const extra = ['Abril', 'Maio', 'Junho'].map((m, i) => ({ ic: 'home', t: `Assembleia de ${m}`, d: `15/0${i + 4}`, s: `Limite para oferta de lance: 12/0${i + 4}` }))
  return (
    <Screen>
      <AppBar title="Calendário das assembleias" />
      <div style={{ paddingTop: 16 }}><TL items={all ? [...base, ...extra] : base} current={2} /></div>
      {!all && (
        <button className="row" onClick={() => setAll(true)} style={{ paddingTop: 0 }}>
          <span style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--border)', display: 'grid', placeItems: 'center' }}><Icon n="plus" size={20} /></span>
          <span className="tx" style={{ fontWeight: 700 }}>Mostrar mais</span><Icon n="chevD" size={20} />
        </button>
      )}
    </Screen>
  )
}

export const Etapas = () => (
  <Screen>
    <AppBar title="Etapas da assembleia" />
    <div style={{ paddingTop: 16 }}>
      <TL items={[
        { ic: 'calendar', t: 'Momento Chave', d: 'A assembleia é o momento principal para a contemplação do seu bem.' },
        { ic: 'key', t: 'Formas de Contemplação', d: 'A contemplação pode acontecer por sorteio ou por lance.' },
        { ic: 'laptop', t: 'Assembleia Eletrônica', d: 'Ela ocorre mensalmente de forma eletrônica, com apuração automática e é regulamentada pelo Banco Central e Caixa Econômica Federal.' },
        { ic: 'hand', t: 'Base do Sorteio', d: 'Os sorteios da cota são definidos com base nos resultados da Loteria Federal (quartas e sábados).' },
        { ic: 'redo', t: 'Equivalência da Cota', d: 'O número sorteado na loteria é equivalido para determinar a cota contemplada no grupo.' },
        { ic: 'mobile', t: 'Consulta do Resultado', d: 'Você pode verificar se sua cota foi sorteada na área do cliente (site/app Caixa Consórcio) ou por e-mail.' },
      ]} />
    </div>
  </Screen>
)
