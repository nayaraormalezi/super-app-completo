import { useEffect, useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Icon, InfoPage, KV, Row, Screen } from '../ui'

const T = { color: 'var(--text)' }

export function Solicitacoes() {
  const nav = useNav()
  const items: [string, string, string][] = [
    ['headset', 'Registrar chamado', 'registrar_chamado'],
    ['swapv', 'Transferência de cota', 'transferencia'],
    ['hand', 'Uso do crédito', 'uso_credito'],
    ['shield', 'Substituição de Garantia', 'substituicao'],
    ['close', 'Cancelar consórcio', 'cancelamento'],
  ]
  return (
    <Screen>
      <AppBar />
      <h1 className="display">Solicitações</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px 0', padding: '8px 0', justifyItems: 'center' }}>
        {items.map(([ic, l, to], i) => (
          <button key={l} className="shortcut" style={i === 3 ? { gridColumn: 1 } : undefined} onClick={() => nav.push(to)}>
            <span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n={ic} /></span>{l}
          </button>
        ))}
      </div>
    </Screen>
  )
}

export function RegistrarChamado() {
  const nav = useNav()
  const cats: [string, string, string][] = [
    ['dollar', 'Financeiro', 'Pagamentos, boletos e cobranças'],
    ['hand', 'Crédito e contemplação', 'Assembleia e utilização do crédito'],
    ['refresh', 'Alterações na cota', 'Mudanças contratuais'],
    ['doc', 'Documentos', 'Contratos e informes'],
    ['plus', 'Sinistro', 'Ocorrências'],
    ['chat', 'Atendimento', 'Reclamações, elogios e sugestões'],
    ['info', 'Informações', 'Dúvidas e consultas sobre o consórcio'],
  ]
  return (
    <Screen>
      <AppBar title="Registrar chamado" />
      <div className="list" style={{ marginTop: 16 }}>
        {cats.map(([ic, t, d]) => <Row key={t} icon={ic} title={t} desc={d} chev={false} onClick={() => nav.push('chamado_categoria', { titulo: t })} />)}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 8px 12px 16px' }}>
        <b style={{ fontSize: 18 }}>Meus chamados</b>
        <button className="btn text" style={{ fontWeight: 700, fontSize: 16 }} onClick={() => nav.push('meus_chamados')}>Ver todos</button>
      </div>
      <ChamadoCard compact />
      <div style={{ height: 24 }} />
    </Screen>
  )
}

function ChamadoCard({ compact }: { compact?: boolean }) {
  const nav = useNav()
  return (
    <div className="cotacard" style={{ margin: '0 16px', minHeight: compact ? undefined : 606 }}>
      <div className="small" style={{ fontWeight: 500, color: 'var(--text-2)' }}>12345678</div>
      <div className="ct" style={{ marginBottom: 0 }}>Informações - Produtos e serviços</div>
      <div className="small muted" style={{ marginBottom: 12 }}>Dúvidas sobre o valor da parcela</div>
      <div className="badges"><Badge>Resolvida</Badge></div>
      <KV k="Data da abertura" v="13/01/2026" />
      <KV k="Canal de abertura" v="Web - Seguradora" />
      {compact ? (
        <div className="actions"><Btn block={false} onClick={() => nav.push('chamado_detalhe')}>Mostrar detalhes</Btn></div>
      ) : (
        <>
          <div className="kvstack"><span>Mensagem</span><b>Teste (apenas para testar a jornada)</b></div>
          <div className="kvstack" style={{ borderBottom: 0 }}><span>Conclusão</span><b style={{ display: 'block', lineHeight: '24px' }}>Olá, tudo bem? Espero que sim!<br /><br />Solicitação teste encerrada.<br /><br />Ficou alguma duvida? Entre em nosso site (www.caixaconsorcio.com.br) e acesse o atendimento online ou entre em contato com a central no telefone 0800 975 1000.</b></div>
        </>
      )}
    </div>
  )
}
export function ChamadoDetalhe() {
  return <Screen><AppBar title="Meus chamados" /><div style={{ paddingTop: 12 }}><ChamadoCard /></div><div style={{ height: 24 }} /></Screen>
}

/* Categoria → subcategorias (Informações tem 2 níveis no Figma) */
const SUB: Record<string, string[]> = {
  Informações: ['Produtos e serviços', 'Informação do produto contratado', 'Área do cliente', 'Representante de grupo'],
  'Produtos e serviços': ['Assembleia / contemplação', 'Dúvidas sobre seguros no consórcio'],
}
export function ChamadoCategoria() {
  const nav = useNav()
  const titulo: string = nav.current.params.titulo ?? 'Informações'
  const items = SUB[titulo] ?? ['Dúvidas gerais', 'Outros assuntos']
  const [q, setQ] = useState('')
  return (
    <Screen>
      <AppBar title={titulo} />
      <div className="textfield" style={{ background: 'var(--surface)', borderColor: 'transparent', flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 40 }}>
        <Icon n="search" /><input placeholder="Buscar" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar" />
      </div>
      <div className="list" style={{ marginTop: 8 }}>
        {items.filter((t) => t.toLowerCase().includes(q.toLowerCase())).map((t) => (
          <Row key={t} title={t} chev={false} onClick={() => (SUB[t] ? nav.push('chamado_categoria', { titulo: t }) : nav.push('chamado_form', { titulo, assunto: t }))} />
        ))}
      </div>
    </Screen>
  )
}

export function ChamadoForm() {
  const nav = useNav()
  const { titulo = 'Produtos e serviços', assunto = 'Dúvidas sobre seguros no consórcio' } = nav.current.params
  const [desc, setDesc] = useState('')
  return (
    <Screen footer={<Btn onClick={() => nav.push('chamado_enviar')}>Anexar documento</Btn>}>
      <AppBar title={titulo} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '16px' }}>
        <div className="tf2 locked"><div className="in"><label style={{ fontWeight: 400, color: '#9a9ba6' }}>Assunto</label><div style={{ fontSize: 16, color: '#9a9ba6' }}>{assunto}</div></div><Icon n="lock" size={20} /></div>
        <div className="tf2"><div className="in"><input placeholder="Descrição da solicitação" value={desc} onChange={(e) => setDesc(e.target.value)} aria-label="Descrição da solicitação" /></div></div>
      </div>
    </Screen>
  )
}

export function ChamadoEnviar() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar />
      <h1 className="display">Vamos começar!</h1>
      <div style={{ width: 150, height: 150, borderRadius: '50%', background: '#6edaff', margin: '24px auto', display: 'grid', placeItems: 'center', color: '#0b6b9a' }}><Icon n="doc" size={64} /></div>
      <h2 className="display" style={{ fontSize: 22, lineHeight: '30px' }}>Agora, como deseja enviar o documento</h2>
      <div className="list" style={{ marginTop: 8 }}>
        <Row icon="camera" title="Use a câmera do celular" desc="Tirar foto agora" onClick={() => nav.push('doc_confirmar')} />
        <Row icon="image" title="Imagens ou Arquivo PDF" desc="Escolher da galeria" onClick={() => nav.push('doc_selecionar')} />
      </div>
    </Screen>
  )
}
/* Row with label on top (Figma uses "label + título") */
export function DocSelecionar() {
  const nav = useNav()
  const [picker, setPicker] = useState(false)
  if (picker) return <FilePicker onPick={() => nav.replace('doc_confirmar')} />
  return (
    <Screen footer={<Btn onClick={() => setPicker(true)}>Selecionar documento</Btn>}>
      <AppBar title="Selecionar documento" />
      <div className="cotacard" style={{ margin: '12px 16px', padding: 16 }}>
        <b style={{ fontSize: 16, marginBottom: 8 }}>Documento de identificação</b>
        {['Envie em PDF, JPEG ou PNG.', 'Tamanho máximo: 20 MB.', 'O documento deve estar legível, sem cortes e com todos os dados visíveis.'].map((t) => (
          <div key={t} style={{ display: 'flex', gap: 16, fontSize: 16, lineHeight: '24px', padding: '4px 0' }}><span>—</span><span>{t}</span></div>
        ))}
      </div>
    </Screen>
  )
}
function FilePicker({ onPick }: { onPick: () => void }) {
  const files = [['Nome do arquivo', '12MB, Imagem PDF'], ['Nome do arquivo', '110KB, Imagem JPG'], ...Array(7).fill(['Arquivo', '110KB, Imagem JPG'])]
  return (
    <Screen>
      <div className="appbar"><span className="iconbtn dark"><Icon n="list" /></span><div className="title" style={{ fontFamily: 'var(--font-text)', fontSize: 22 }}>Recente</div><span className="iconbtn dark"><Icon n="search" /></span><span className="iconbtn dark">⋮</span></div>
      {files.map(([n, d], i) => (
        <button key={i} className="row" style={{ borderBottom: '1px solid var(--border)', margin: '0 16px', width: 'calc(100% - 32px)', padding: '8px 0' }} onClick={onPick}>
          <span style={{ width: 56, height: 56, borderRadius: 12, background: 'var(--surface)', flex: 'none' }} />
          <span className="tx"><div className="t">{n}</div><div className="d">10:50, {d}</div></span>
        </button>
      ))}
    </Screen>
  )
}
export function DocConfirmar() {
  const nav = useNav()
  const [p, setP] = useState(0)
  useEffect(() => { const t = setInterval(() => setP((x) => Math.min(100, x + 20)), 250); return () => clearInterval(t) }, [])
  const done = p >= 100
  return (
    <Screen footer={<><Btn kind="secondary" disabled={!done} onClick={() => nav.replace('doc_selecionar')}>Trocar arquivo</Btn><Btn disabled={!done} onClick={() => nav.reset('doc_sucesso')}>Confirmar e enviar</Btn></>}>
      <AppBar title="Confirmar documento" />
      <div className="cotacard" style={{ margin: '12px 16px', padding: 16 }}>
        <b style={{ fontSize: 16, marginBottom: 16 }}>Documento de identificação</b>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <span className="thumb" style={{ width: 72, height: 72, borderRadius: 12, backgroundSize: '18px 18px' }} />
          <div style={{ flex: 1 }}>
            <b className="small">Nome do arquivo</b><div className="small">125MB, PDF</div>
            {!done && <div className="progress" style={{ margin: '12px 0 0' }}><i style={{ width: `${p}%` }} /></div>}
          </div>
        </div>
      </div>
    </Screen>
  )
}
export function DocSucesso() {
  const nav = useNav()
  return (
    <Screen footer={<Btn onClick={() => nav.reset('meus_chamados')}>Ok, entendi</Btn>}>
      <AppBar onClose />
      <div className="hero-badge"><Icon n="check" size={64} /></div>
      <h1 className="display">Documento enviado com sucesso</h1>
      <p className="sub" style={T}>Suas informações foram enviadas com sucesso. Em até 48 horas você receberá um retorno por e-mail e WhatsApp.</p>
    </Screen>
  )
}

export function MeusChamados() {
  const nav = useNav()
  const items: [string, string, string][] = [['12345678', '15/02/2026', 'Resolvida'], ['91011121', '15/01/2026', 'Em aberto'], ['13141516', '15/12/2025', 'Em aberto']]
  return (
    <Screen>
      <AppBar title="Meus chamados" />
      <div className="list" style={{ marginTop: 16 }}>
        {items.map(([n, d, s]) => (
          <button key={n} className="row" onClick={() => nav.push('chamado_detalhe')}>
            <span className="tx"><div className="d" style={{ color: 'var(--text)' }}>Chamado - {n}</div><div className="t" style={{ fontSize: 18 }}>{d}</div></span>
            <Badge tone={s === 'Resolvida' ? undefined : 'red'}>{s}</Badge>
          </button>
        ))}
      </div>
    </Screen>
  )
}

/* Telas de saída (WhatsApp / chat) — placeholders do Figma */
export function Externo() {
  const nav = useNav()
  return (
    <div className="scroll" style={{ display: 'grid', placeItems: 'center', textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '28px', cursor: 'pointer' }} onClick={() => nav.back()}>
      <span>{nav.current.params.texto ?? 'Vai para o chat humanizado'}<br /><small style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: 'var(--text-3)' }}>(toque para voltar)</small></span>
    </div>
  )
}

const ul3 = (last: string) => <ul style={T}><li>Como funciona o processo</li><li>Quais documentos são necessários</li><li>{last}</li></ul>
export function UsoCredito() {
  const nav = useNav()
  return (
    <InfoPage title="Uso do crédito" cta={<><Btn kind="secondary" onClick={() => nav.toast('Cartilha baixada (protótipo)')}>Baixar cartilha</Btn><Btn onClick={() => nav.push('externo', { texto: 'Vai para o WhatsApp de Uso do crédito' })}>Iniciar atendimento</Btn></>}>
      <p style={T}>Você vai iniciar uma conversa para solicitar o uso do seu crédito.</p>
      <p style={T}>Durante o atendimento, vamos te orientar sobre:</p>
      {ul3('Próximos passos até a liberação')}
      <p style={T}>É rápido e você pode tirar suas dúvidas no caminho.</p>
    </InfoPage>
  )
}
export function Transferencia() {
  const nav = useNav()
  return (
    <InfoPage title="Transferência de cota" cta={<><Btn kind="secondary" onClick={() => nav.toast('Cartilha baixada (protótipo)')}>Baixar cartilha</Btn><Btn onClick={() => nav.push('externo')}>Iniciar atendimento</Btn></>}>
      <p style={T}>Você vai iniciar uma conversa para solicitar a transferência da sua cota.</p>
      <p style={T}>Durante o atendimento, vamos te orientar sobre:</p>
      {ul3('Análise e aprovação da transferência')}
      <p style={T}>É rápido e você pode tirar suas dúvidas no caminho.</p>
    </InfoPage>
  )
}
export function Substituicao() {
  const nav = useNav()
  return (
    <InfoPage title="Substituição de garantia" cta={<Btn onClick={() => nav.push('externo')}>Iniciar atendimento</Btn>}>
      <p style={T}>Você vai iniciar uma conversa para solicitar a substituição da garantia do seu consórcio.</p>
      <p style={T}>Durante o atendimento, vamos te orientar sobre:</p>
      {ul3('Análise e aprovação da nova garantia')}
      <p style={T}>É rápido e você pode tirar suas dúvidas no caminho.</p>
    </InfoPage>
  )
}

/* Cancelamento: 3 variações do Figma */
const REGRAS = (
  <ul style={T}>
    <li><strong>Cancelamento até 7 dias:</strong><br />Se sua contratação ocorreu fora da agência (internet, telefone), você pode cancelar em até 7 dias corridos da assinatura e receber devolução integral dos valores pagos, sem multa.</li>
    <li><strong>Cancelamento após 7 dias:</strong><br />Você tem direito à restituição dos valores pagos ao Fundo Comum, com desconto de 10% de multa. A devolução ocorre por sorteio nas assembleias mensais (AGO) ou no encerramento do grupo. Taxas de administração, fundo de reserva e seguros não são devolvidos.</li>
    <li><strong>Cota contemplada:</strong><br />Se você já utilizou o crédito para adquirir o bem, o cancelamento não é permitido. Caso ainda não tenha utilizado, o crédito disponível será proporcional ao valor já amortizado.</li>
  </ul>
)
export function Cancelamento() {
  const nav = useNav()
  const v = nav.store.cancelVar ?? (nav.cota === 'contemplada' ? 'contemplada' : 'online')
  const sw = (
    <div className="seg3" style={{ margin: '0 16px 16px' }}>
      {[['online', 'Online'], ['agencia', 'Agência'], ['contemplada', 'Contemplada']].map(([k, l]) => <button key={k} className={v === k ? 'on' : ''} onClick={() => nav.setStore({ cancelVar: k })}>{l}</button>)}
    </div>
  )
  if (v === 'contemplada') return (
    <InfoPage title="Cancelamento" cta={<><Btn kind="secondary" onClick={() => nav.back()}>Voltar</Btn><Btn onClick={() => nav.push('externo')}>Iniciar atendimento</Btn></>}>
      <p style={T}>Sua cota já foi contemplada e o crédito foi utilizado para aquisição do bem. De acordo com as regras do consórcio, não é possível realizar o cancelamento nesta situação.</p>
      <p style={T}>Caso ainda tenha alguma dúvida, fale com os nossos atendentes através do chat.</p>
      <div style={{ margin: '0 -16px' }}>{sw}</div>
    </InfoPage>
  )
  if (v === 'agencia') return (
    <InfoPage title="Regras para cancelamento" cta={<Btn onClick={() => nav.back()}>Voltar</Btn>}>
      {REGRAS}
      <p style={T}>Como a sua cota foi contratada em uma agência CAIXA, o cancelamento deve ser solicitado pela Central de Atendimento.</p>
      <p style={T}>Ligue para: <b><i>0800 975 1000</i></b><br />Horário: 8h às 18h (dias úteis)</p>
      <div style={{ margin: '0 -16px' }}>{sw}</div>
    </InfoPage>
  )
  return (
    <InfoPage title="Regras para cancelamento" cta={<><Btn kind="secondary" onClick={() => nav.back()}>Voltar</Btn><Btn onClick={() => nav.push('externo')}>Iniciar atendimento</Btn></>}>
      {REGRAS}
      <p style={T}>Caso deseje seguir com o cancelamento, converse com um de nossos atendentes.</p>
      <div style={{ margin: '0 -16px' }}>{sw}</div>
    </InfoPage>
  )
}
