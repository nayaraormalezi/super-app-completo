import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Icon, InfoPage, Row, Screen, Sheet } from '../ui'

export function Solicitacoes() {
  const nav = useNav()
  const items: [string, string, string][] = [
    ['headset', 'Registrar chamado', 'registrar_chamado'],
    ['swap', 'Transferência de cota', 'transferencia'],
    ['hand', 'Uso do crédito', 'uso_credito'],
    ['shield', 'Substituição de Garantia', 'substituicao'],
    ['close', 'Cancelar consórcio', 'cancelamento'],
  ]
  return (
    <Screen>
      <AppBar />
      <h1 className="display">Solicitações</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px 0', padding: '8px 0' }}>
        {items.map(([ic, l, to]) => (
          <button key={l} className="shortcut" style={{ width: '33%' }} onClick={() => nav.push(to)}>
            <span className="circle" style={{ background: 'var(--surface-2)' }}><Icon n={ic} /></span>{l}
          </button>
        ))}
      </div>
    </Screen>
  )
}

export function RegistrarChamado() {
  const nav = useNav()
  const cats: [string, string, string, string][] = [
    ['dollar', 'Financeiro', 'Pagamentos, boletos e cobranças', 'Dúvidas sobre pagamentos'],
    ['hand', 'Crédito e contemplação', 'Assembleia e utilização do crédito', 'Dúvidas sobre crédito'],
    ['refresh', 'Alterações na cota', 'Mudanças contratuais', 'Alteração contratual'],
    ['doc', 'Documentos', 'Contratos e informes', 'Solicitação de documentos'],
    ['alert', 'Sinistro', 'Ocorrências', 'Comunicação de sinistro'],
    ['chat', 'Atendimento', 'Reclamações, elogios e sugestões', 'Atendimento'],
    ['info', 'Informações', 'Dúvidas e consultas sobre o consórcio', 'Dúvidas sobre seguros no consórcio'],
  ]
  return (
    <Screen>
      <AppBar title="Registrar chamado" />
      <div className="list" style={{ marginTop: 8, borderTop: '1px solid var(--border)' }}>
        {cats.map(([ic, t, d, assunto]) => (
          <Row key={t} icon={ic} title={t} desc={d} chev={false} onClick={() => nav.push('chamado_form', { titulo: t === 'Informações' ? 'Produtos e serviços' : t, assunto })} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 16px 8px' }}>
        <b style={{ fontSize: 18 }}>Meus chamados</b>
        <button className="btn text" onClick={() => nav.push('meus_chamados')}>Ver todos</button>
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="eyebrow">12345678</div>
        <div className="ct" style={{ fontSize: 20 }}>Informações - Produtos e serviços</div>
        <div className="cs">Dúvidas sobre o valor da parcela</div>
        <Badge>Resolvida</Badge>
        <div className="kv" style={{ marginTop: 8 }}><span>Data da abertura</span><b>13/01/2026</b></div>
        <div className="kv"><span>Canal de abertura</span><b>Web - Seguradora</b></div>
        <div className="actions"><Btn block={false} sm onClick={() => nav.push('meus_chamados')}>Mostrar detalhes</Btn></div>
      </div>
    </Screen>
  )
}

export function ChamadoForm() {
  const nav = useNav()
  const { titulo = 'Produtos e serviços', assunto = 'Dúvidas sobre seguros no consórcio' } = nav.current.params
  const [desc, setDesc] = useState('')
  return (
    <Screen footer={<Btn onClick={() => nav.push('chamado_enviar', { titulo })}>Anexar documento</Btn>}>
      <AppBar title={titulo} />
      <div className="textfield locked">
        <label>Assunto</label>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16 }}>{assunto}</span><Icon n="lock" size={20} />
        </div>
      </div>
      <div className="textfield">
        <input placeholder="Descrição da solicitação" value={desc} onChange={(e) => setDesc(e.target.value)} aria-label="Descrição da solicitação" />
      </div>
    </Screen>
  )
}

export function ChamadoEnviar() {
  const nav = useNav()
  const [done, setDone] = useState(false)
  const send = () => setDone(true)
  return (
    <Screen>
      <AppBar />
      <h1 className="display">Vamos começar!</h1>
      <div style={{ width: 150, height: 150, borderRadius: '50%', background: '#6edaff', margin: '24px auto', display: 'grid', placeItems: 'center', color: '#fff' }}>
        <Icon n="doc" size={64} />
      </div>
      <h2 className="display" style={{ fontSize: 22, lineHeight: '30px' }}>Agora, como deseja enviar o documento</h2>
      <div className="list" style={{ marginTop: 8 }}>
        <Row icon="camera" title="Use a câmera do celular" desc="Tirar foto agora" onClick={send} />
        <Row icon="image" title="Imagens ou Arquivo PDF" desc="Escolher da galeria" onClick={send} />
      </div>
      {done && (
        <Sheet title="Chamado registrado" onClose={() => nav.popTo('solicitacoes')} footer={<Btn onClick={() => nav.push('meus_chamados')}>Ver meus chamados</Btn>}>
          <p className="sub" style={{ padding: 16 }}>Recebemos o seu documento. Protocolo <b>12345679</b>.</p>
        </Sheet>
      )}
    </Screen>
  )
}

export function MeusChamados() {
  const items: [string, string, string][] = [['12345678', '15/02/2026', 'Resolvida'], ['91011121', '15/01/2026', 'Em aberto'], ['13141516', '15/12/2025', 'Em aberto']]
  return (
    <Screen>
      <AppBar title="Meus chamados" />
      <div className="list" style={{ marginTop: 8, borderTop: '1px solid var(--border)' }}>
        {items.map(([n, d, s]) => (
          <div key={n} className="row">
            <div className="tx"><div className="d">Chamado - {n}</div><div className="t" style={{ fontSize: 18 }}>{d}</div></div>
            <Badge tone={s === 'Resolvida' ? undefined : 'red'}>{s}</Badge>
          </div>
        ))}
      </div>
    </Screen>
  )
}

export function UsoCredito() {
  const nav = useNav()
  return (
    <InfoPage
      title="Uso do crédito"
      cta={
        <>
          <Btn kind="secondary" onClick={() => nav.toast('Cartilha baixada (protótipo)')}>Baixar cartilha</Btn>
          <Btn onClick={() => nav.push('chamado_form', { titulo: 'Uso do crédito', assunto: 'Solicitação de uso do crédito' })}>Iniciar atendimento</Btn>
        </>
      }
    >
      <p>Você vai iniciar uma conversa para solicitar o uso do seu crédito.</p>
      <p>Durante o atendimento, vamos te orientar sobre:</p>
      <ul><li>Como funciona o processo</li><li>Quais documentos são necessários</li><li>Próximos passos até a liberação</li></ul>
      <p>É rápido e você pode tirar suas dúvidas no caminho.</p>
    </InfoPage>
  )
}

export function Cancelamento() {
  const nav = useNav()
  return (
    <InfoPage title="Regras para cancelamento" cta={<Btn onClick={() => nav.back()}>Voltar</Btn>}>
      <ul style={{ color: 'var(--text)' }}>
        <li><strong>Cancelamento até 7 dias:</strong> se sua contratação ocorreu fora da agência (internet, telefone), você pode cancelar em até 7 dias corridos da assinatura e receber devolução integral dos valores pagos, sem multa.</li>
        <li><strong>Cancelamento após 7 dias:</strong> você tem direito à restituição dos valores pagos ao Fundo Comum, com desconto de 10% de multa. A devolução ocorre por sorteio nas assembleias mensais (AGO) ou no encerramento do grupo. Taxas de administração, fundo de reserva e seguros não são devolvidos.</li>
        <li><strong>Cota contemplada:</strong> se você já utilizou o crédito para adquirir o bem, o cancelamento não é permitido. Caso ainda não tenha utilizado, o crédito disponível será proporcional ao valor já amortizado.</li>
      </ul>
      <p>Como a sua cota foi contratada em uma agência CAIXA, o cancelamento deve ser solicitado pela Central de Atendimento.</p>
      <p>Ligue para: <b><i>0800 975 1000</i></b><br />Horário: 8h às 18h (dias úteis)</p>
    </InfoPage>
  )
}

export const Transferencia = () => (
  <InfoPage title="Transferência de cota" cta={<TransfCta />}>
    <p>Você pode transferir a sua cota para outra pessoa. O novo titular passa a assumir as parcelas e os direitos do contrato.</p>
  </InfoPage>
)
function TransfCta() {
  const nav = useNav()
  return <Btn onClick={() => nav.push('chamado_form', { titulo: 'Transferência de cota', assunto: 'Solicitação de transferência' })}>Iniciar atendimento</Btn>
}
export const Substituicao = () => (
  <InfoPage title="Substituição de garantia" cta={<SubCta />}>
    <p>Se você foi contemplado, pode solicitar a troca do bem dado em garantia, desde que o novo bem seja aprovado em análise.</p>
  </InfoPage>
)
function SubCta() {
  const nav = useNav()
  return <Btn onClick={() => nav.push('chamado_form', { titulo: 'Substituição de garantia', assunto: 'Substituição de garantia' })}>Iniciar atendimento</Btn>
}
