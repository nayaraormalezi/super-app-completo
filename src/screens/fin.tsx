import { useState } from 'react'
import { useNav } from '../nav'
import { AppBar, Badge, Btn, Dialog, Field, Icon, InfoPage, KV, MoneyInput, Row, Screen, Sheet } from '../ui'

const infoBtn = (go: () => void) => <button className="iconbtn" aria-label="Informações" onClick={go}><Icon n="info" /></button>

/* ============ Financeiro (tela base) ============ */
export function Financeiro() {
  const nav = useNav()
  const [more, setMore] = useState(true)
  const sc = (ic: string, l: string, to: string) => <button key={l} className="shortcut" onClick={() => nav.push(to)}><span className="circle"><Icon n={ic} /></span>{l}</button>
  return (
    <Screen>
      <AppBar title="Financeiro" />
      <div className="parcel" style={{ paddingTop: 8 }}>
        <div className="pl">Parcela 60 de 72</div>
        <button className="pv" style={{ width: '100%' }} onClick={() => nav.push('financeiro_pagar')}><b>R$ 1.582,98</b><span style={{ color: 'var(--primary)' }}><Icon n="chevR" /></span></button>
        <Badge>Paga</Badge>
      </div>
      <div className="shortcuts" style={{ paddingTop: 16 }}>
        {sc('barcode', 'Pagar', 'financeiro_pagar')}
        {sc('cardswap', 'Alterar forma de pagamento', 'financeiro_forma')}
        {sc('calendar', 'Antecipar pagamentos', 'financeiro_antecipar')}
      </div>
      {more && <div className="shortcuts" style={{ paddingTop: 12 }}>
        {sc('clipCheck', 'Quitar consórcio', 'financeiro_quitar')}
        {sc('receipt', 'Extrato', 'financeiro_extrato')}
        {sc('trend', 'Informe de rendimentos', 'financeiro_informe')}
      </div>}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
        <button className="btn text" onClick={() => setMore(!more)} style={{ fontWeight: 700, fontSize: 16 }}>{more ? 'Mostrar menos' : 'Mostrar mais'} <Icon n={more ? 'chevU' : 'chevD'} size={20} /></button>
      </div>
      <div className="cotacard" style={{ margin: '8px 16px 0', minHeight: 408 }}>
        <div className="ct">Dados da cobrança</div>
        <KV k="Forma de pagamento" v="Boleto" />
        <KV k="Vencimento" v="Todo dia 10" />
        <KV k="Fundo reserva" v="2,5%" />
        <KV k="Taxa de administração" v="13%" />
        <KV k="Valor total pago" v="R$ 243.055,55" />
        <KV k="Saldo devedor" v="R$ 6944,45" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '24px 8px 8px 16px' }}>
        <b style={{ fontSize: 18, lineHeight: '28px', maxWidth: 160 }}>Histórico de Pagamento</b>
        <button className="btn text" style={{ fontWeight: 700, fontSize: 16 }} onClick={() => nav.push('financeiro_historico')}>Mostrar todos</button>
      </div>
      <div className="list">
        {[['59', '18/12/2025'], ['58', '18/11/2025'], ['57', '18/10/2025']].map(([n, d]) => (
          <Row key={n} title={`Parcela ${n} de 72`} desc={`Pago em ${d}`} onClick={() => nav.push('financeiro_status', { n })} />
        ))}
      </div>
    </Screen>
  )
}

/* ============ Pagamento de parcela ============ */
export function Pagar() {
  const nav = useNav()
  const sc = (ic: React.ReactNode, l: string, msg: string) => <button className="shortcut" onClick={() => nav.toast(msg)}><span className="circle">{ic}</span>{l}</button>
  return (
    <Screen>
      <AppBar title="Pagamento de parcela" />
      <div className="ficon"><Icon n="barcode" /></div>
      <div className="parcel">
        <div className="pl">Parcela 60 de 72</div>
        <div className="pv"><b>R$ 1.582,98</b></div>
        <div className="muted">Vence em 10/01</div>
      </div>
      <div className="shortcuts" style={{ paddingTop: 20 }}>
        {sc(<Icon n="barcode" />, 'Boleto', 'Boleto gerado (protótipo)')}
        {sc(<span style={{ width: 24, height: 24, background: '#0033ff', color: '#f39200', fontWeight: 900, display: 'grid', placeItems: 'center', fontSize: 18 }}>X</span>, 'Pagar com CAIXA', 'Abrindo app CAIXA (protótipo)')}
        {sc(<Icon n="barcode" />, 'Copiar código de barras', 'Código copiado')}
      </div>
      <b style={{ display: 'block', fontSize: 18, padding: '24px 16px 12px' }}>Detalhes da parcela</b>
      <div className="card tight" style={{ marginBottom: 24 }}>
        <Field label="Data de vencimento">13/01/2026</Field>
        <Field label="Forma de pagamento">Boleto</Field>
        <Field label="Mês referente">Janeiro 2026</Field>
        <Field label="Parcela">Parcela 60 de 72</Field>
      </div>
    </Screen>
  )
}

/* ============ Quitar ============ */
export function Quitar() {
  const nav = useNav()
  const [dlg, setDlg] = useState(false)
  return (
    <Screen>
      <AppBar title="Quitar consórcio" right={infoBtn(() => nav.push('financeiro_quitar_info'))} />
      <div className="cotacard" style={{ margin: '12px 16px' }}>
        <div className="ct" style={{ marginBottom: 0 }}>Quitar consórcio</div>
        <div className="small muted" style={{ marginBottom: 8 }}>Confira abaixo o valor do saldo devedor e seu boleto será gerado em seguida.</div>
        <KV k="Valor para quitação" v="R$ 51.047,36" />
        <KV k="Prazo restante" v="12 meses" />
        <div className="actions"><Btn block={false} onClick={() => setDlg(true)}>Gerar boleto</Btn></div>
      </div>
      {dlg && <BoletoDialog onClose={() => { setDlg(false); nav.push('financeiro_pagar') }} />}
    </Screen>
  )
}
function BoletoDialog({ onClose }: { onClose: () => void }) {
  return (
    <div className="dialog-scrim" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>Importante</h3>
        <p style={{ fontSize: 16 }}>O registro desse boleto pode levar até 1 hora. Por favor, aguarde esse período antes de realizar o pagamento. O pagamento poderá ser reconhecido em até 2 dias úteis.</p>
        <div className="da"><button className="btn text" style={{ fontWeight: 700 }} onClick={onClose}>Ok, entendi</button></div>
      </div>
    </div>
  )
}
export function QuitarInfo() {
  const nav = useNav()
  return (
    <InfoPage title="Importante" cta={<Btn onClick={() => nav.push('contrato')}>Consultar contrato</Btn>}>
      <p style={{ color: 'var(--text)' }}>A quitação da cota não garante a contemplação. A quitação plena será confirmada somente na data da assembleia posterior ao pagamento.</p>
      <p style={{ color: 'var(--text)' }}>Para demais regras, consulte o contrato.</p>
    </InfoPage>
  )
}

/* ============ Alterar forma de pagamento ============ */
export function FormaPagamento() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Alterar forma de pagamento" />
      <div className="cotacard" style={{ margin: '12px 16px' }}>
        <div className="ct" style={{ marginBottom: 0 }}>Forma de pagamento</div>
        <div className="small muted" style={{ marginBottom: 16 }}>A sua forma atual de pagamento é <b>boleto</b></div>
        <p style={{ fontSize: 16, lineHeight: '24px' }}>A conta para débito das suas parcelas deve ser em conta CAIXA, e em nome do titular da cota e será utilizada até o final do seu consórcio ou até que uma nova alteração na forma de pagamento seja realizada</p>
        <div className="actions"><Btn block={false} onClick={() => nav.push('financeiro_forma_conta')}>Alterar para débito em conta</Btn></div>
      </div>
    </Screen>
  )
}
export function FormaConta() {
  const nav = useNav()
  const [tipo, setTipo] = useState('')
  const [draft, setDraft] = useState('')
  const [sheet, setSheet] = useState(false)
  const [f, setF] = useState({ ag: '', agdv: '', ct: '', ctdv: '' })
  const filled = tipo && f.ag && f.ct
  const inp = (k: keyof typeof f, label: string, flex = 1) => (
    <div className="tf2" style={{ flex }}><div className="in"><label>{label}</label><input inputMode="numeric" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-label={label} /></div></div>
  )
  return (
    <Screen footer={<Btn onClick={() => nav.replace('financeiro_forma_ok')}>Confirmar</Btn>}>
      <AppBar title="Alterar forma de pagamento" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '8px 16px' }}>
        <div className={`tf2 ${filled ? '' : 'locked'}`}><div className="in"><label>Banco</label><div style={{ fontSize: 16 }}>104 - Caixa Econômica</div></div>{!filled && <Icon n="lock" size={20} />}</div>
        <button className="tf2" style={{ textAlign: 'left' }} onClick={() => { setDraft(tipo); setSheet(true) }}><div className="in"><label>Tipo de Conta</label><div style={{ fontSize: 16, minHeight: 22 }}>{tipo}</div></div><Icon n="chevD" /></button>
        <div style={{ display: 'flex', gap: 16 }}>{inp('ag', 'Agência', 2.2)}{inp('agdv', 'DV')}</div>
        <div style={{ display: 'flex', gap: 16 }}>{inp('ct', 'Conta', 2.2)}{inp('ctdv', 'DV')}</div>
      </div>
      {filled && <div className="infobox" style={{ margin: '8px 16px' }}><span style={{ color: 'var(--primary-dark)' }}><Icon n="info" /></span><div><b>Importante</b>A conta para débito das suas parcelas deve ser em nome do titular da cota e será utilizada até o final do seu consórcio ou até que uma nova alteração na forma de pagamento seja realizada</div></div>}
      {sheet && (
        <Sheet title="Tipo de conta" onClose={() => setSheet(false)} footer={<Btn dk onClick={() => { setTipo(draft); setSheet(false) }}>Aplicar filtro</Btn>}>
          {['Conta corrente', 'Conta poupança'].map((t) => (
            <button key={t} className="row" onClick={() => setDraft(t.replace('Conta c', 'C').replace('Conta p', 'P'))}>
              <span className="tx"><div className="t">{t}</div></span>
              {draft && t.toLowerCase().includes(draft.toLowerCase()) && <span className="chev"><Icon n="check" /></span>}
            </button>
          ))}
        </Sheet>
      )}
    </Screen>
  )
}
export function FormaOk() {
  const nav = useNav()
  return (
    <Screen footer={<Btn onClick={() => nav.popTo('financeiro')}>Voltar para financeiro</Btn>}>
      <AppBar onClose />
      <div className="hero-badge"><Icon n="check" size={64} /></div>
      <h1 className="display" style={{ textAlign: 'center', paddingBottom: 4 }}>Você alterou a sua forma de pagamento!</h1>
      <p className="sub" style={{ textAlign: 'center', color: 'var(--text)' }}>Fique atento, a alteração será realizada a partir do pagamento da parcela do mês de fevereiro.</p>
    </Screen>
  )
}

/* ============ Antecipar saldo devedor ============ */
export function Antecipar() {
  const nav = useNav()
  const [v, setV] = useState(18000)
  return (
    <Screen footer={<Btn dk disabled={v <= 0 || v > 54200} onClick={() => nav.push('financeiro_antecipar_reducao')}>Escolher forma de redução</Btn>}>
      <AppBar title="Antecipar saldo devedor" right={infoBtn(() => nav.push('financeiro_antecipar_info'))} />
      <b style={{ display: 'block', fontSize: 18, lineHeight: '28px', padding: '16px 16px 0' }}>Digite o valor que você deseja antecipar</b>
      <MoneyInput dark value={v} onChange={setV} />
      <div className={`hint ${v > 54200 ? 'err' : ''}`} style={{ justifyContent: 'center' }}><Icon n="info" size={16} /> Saldo devedor: R$ 54.200,00</div>
    </Screen>
  )
}
export function AnteciparReducao() {
  const nav = useNav()
  const [prazo, setPrazo] = useState(true)
  const [dlg, setDlg] = useState(false)
  return (
    <Screen footer={<Btn onClick={() => setDlg(true)}>Gerar boleto</Btn>}>
      <AppBar title="Antecipar saldo devedor" />
      <b style={{ display: 'block', fontSize: 18, padding: '16px 16px 8px' }}>Qual redução você deseja fazer?</b>
      <div className="list">
        <button className="row" onClick={() => setPrazo(true)}><span className="tx"><div className="t">Prazo</div></span><span className={`toggle ${prazo ? 'on' : ''}`} /></button>
        <button className="row" onClick={() => setPrazo(false)}><span className="tx"><div className="t">Valor da parcela</div></span><span className={`toggle ${!prazo ? 'on' : ''}`} /></button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 16px 0', fontSize: 14 }}>
        <div><b style={{ color: 'var(--text-2)' }}>{prazo ? 'Prazo atual' : 'Parcela atual'}</b><div style={{ fontSize: 16, color: 'var(--text-2)', paddingTop: 8 }}>{prazo ? '31 meses' : '1.582,98'}</div></div>
        <div style={{ textAlign: 'right' }}><b style={{ color: 'var(--text-2)' }}>{prazo ? 'Prazo atualizado' : 'Parcela atualizada'}</b><div style={{ fontSize: 16, color: 'var(--text-2)', paddingTop: 8 }}>{prazo ? '29 meses' : '1.187,28'}</div></div>
      </div>
      <div className="infobox" style={{ margin: '24px 16px' }}><span style={{ color: 'var(--primary-dark)' }}><Icon n="info" /></span><div><b>Importante</b>{prazo ? 'O valor que você deseja fazer a antecipação, além de reduzir o prazo, também ajustará o valor da parcela para R$ 420,00' : 'O valor que você deseja fazer a antecipação, além de reduzir o valor da parcela, também ajustará o prazo para 2 meses.'}</div></div>
      {dlg && <BoletoDialog onClose={() => { setDlg(false); nav.push('financeiro_pagar') }} />}
    </Screen>
  )
}
export function AnteciparInfo() {
  const nav = useNav()
  return (
    <InfoPage title="Importante" cta={<Btn onClick={() => nav.push('contrato')}>Consultar contrato</Btn>}>
      <p style={{ color: 'var(--text)' }}>A antecipação será realizada na ordem inversa, começando pela última parcela, e sem efeito para parcelas vencidas (estas devem ser pagas separadamente);</p>
      <p style={{ color: 'var(--text)' }}>A antecipação das parcelas não garante a contemplação (caso a cota não esteja contemplada);</p>
      <p style={{ color: 'var(--text)' }}>Em caso de antecipação diluída, se a parcela do mês foi emitida, a diluição só ocorrerá no mês posterior.</p>
      <p style={{ color: 'var(--text)' }}>Para demais regras, consulte o contrato.</p>
    </InfoPage>
  )
}

/* ============ Extrato / Informe / Histórico / Status ============ */
const dl = <span style={{ color: 'var(--text)' }}><Icon n="download" /></span>
export function Extrato() {
  const nav = useNav()
  const g: [string, string[]][] = [['2026', ['Fevereiro', 'Janeiro']], ['2025', ['Dezembro', 'Novembro', 'Outubro', 'Setembro', 'Agosto']]]
  return (
    <Screen>
      <AppBar title="Extrato" />
      {g.map(([y, ms]) => (
        <div key={y}><div className="yearh">{y}</div>
          <div className="list">{ms.map((m) => <Row key={m} title={m} chev={false} right={dl} onClick={() => nav.toast(`Extrato de ${m} baixado`)} />)}</div>
        </div>
      ))}
    </Screen>
  )
}
export function Informe() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Informe de rendimentos" />
      <div className="yearh">2026</div>
      <div className="list"><Row title="2026" desc="Informe referente ao ano de 2025" chev={false} right={dl} onClick={() => nav.toast('Informe baixado (protótipo)')} /></div>
    </Screen>
  )
}
export function Historico() {
  const nav = useNav()
  return (
    <Screen>
      <AppBar title="Histórico de pagamentos" />
      <div className="list" style={{ paddingTop: 8 }}>
        {[['59', '10/01/2026'], ['58', '10/12/2025']].map(([n, d]) => (
          <button key={n} className="row" onClick={() => nav.push('financeiro_status', { n })}>
            <span className="tx"><div className="t">Parcela {n} de 72</div><div className="d">{d}</div></span>
            <Badge>Paga</Badge><span style={{ color: 'var(--primary)' }}><Icon n="download" /></span>
          </button>
        ))}
      </div>
    </Screen>
  )
}
export function StatusPagamento() {
  const nav = useNav()
  const n = nav.current.params.n ?? '58'
  const venc = n === '59' ? '10/01/2026' : '10/12/2025'
  return (
    <Screen>
      <AppBar title="Status do pagamento" />
      <div className="ficon"><Icon n="barcode" /></div>
      <div className="parcel">
        <div className="pl">Parcela {n} de 72</div>
        <div className="pv"><b>R$ 1.582,98</b></div>
        <Badge>Paga</Badge>
      </div>
      <div className="card tight" style={{ marginTop: 16 }}>
        <Field label="Data de vencimento">{venc}</Field>
        <Field label="Tipo de pagamento">Boleto</Field>
        <Field label="Data do pagamento">{venc}</Field>
      </div>
      <div className="shortcuts" style={{ paddingTop: 48 }}>
        <button className="shortcut" style={{ width: 140 }} onClick={() => nav.toast('Abrindo comprovante (protótipo)')}><span className="circle"><Icon n="receipt" /></span>Abrir comprovante</button>
      </div>
    </Screen>
  )
}

export { Dialog }
