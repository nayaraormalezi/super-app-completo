import { useNav } from '../nav'
import { AppBar, Icon, InfoPage, Row, Screen } from '../ui'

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
