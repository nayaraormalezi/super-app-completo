import { ReactElement } from 'react'
import * as Pos from './screens/pos'
import * as Lance from './screens/lance'
import * as Solic from './screens/solic'
import * as Vendas from './screens/vendas'
import * as Sorte from './screens/sortudao'

export interface Def { label: string; group: string; el: () => ReactElement }

export const SCREENS: Record<string, Def> = {
  // Onboarding
  welcome: { group: 'Onboarding', label: 'Boas-vindas', el: () => <Pos.Welcome /> },
  offer: { group: 'Onboarding', label: 'Oferta', el: () => <Pos.Offer /> },
  // Núcleo pós-venda
  consorcio: { group: 'Núcleo pós-venda', label: 'Consórcio (home)', el: () => <Pos.Consorcio /> },
  cotas: { group: 'Núcleo pós-venda', label: 'Minhas cotas (filtros/ordenar)', el: () => <Pos.Cotas /> },
  cota_home: { group: 'Núcleo pós-venda', label: 'Home da cota', el: () => <Pos.CotaHome /> },
  contrato: { group: 'Núcleo pós-venda', label: 'Detalhes do contrato', el: () => <Pos.Contrato /> },
  assembleias: { group: 'Núcleo pós-venda', label: 'Assembleias', el: () => <Pos.Assembleias /> },
  informacoes: { group: 'Núcleo pós-venda', label: 'Informações', el: () => <Pos.Informacoes /> },
  info_page: { group: 'Núcleo pós-venda', label: 'Informação (genérica)', el: () => <Pos.InfoGeneric /> },
  // Financeiro
  financeiro: { group: 'Financeiro', label: 'Financeiro', el: () => <Pos.Financeiro /> },
  financeiro_pagar: { group: 'Financeiro', label: 'Pagamento de parcela', el: () => <Pos.Pagar /> },
  financeiro_quitar: { group: 'Financeiro', label: 'Quitar consórcio', el: () => <Pos.Quitar /> },
  financeiro_antecipar: { group: 'Financeiro', label: 'Antecipar parcelas', el: () => <Pos.Antecipar /> },
  financeiro_extrato: { group: 'Financeiro', label: 'Extrato', el: () => <Pos.Extrato /> },
  financeiro_historico: { group: 'Financeiro', label: 'Histórico de pagamentos', el: () => <Pos.Historico /> },
  financeiro_forma: { group: 'Financeiro', label: 'Alterar forma de pagamento', el: () => <Pos.FormaPagamento /> },
  financeiro_status: { group: 'Financeiro', label: 'Status do pagamento', el: () => <Pos.StatusPagamento /> },
  // Lance e Sortudão
  lance: { group: 'Lance e Sortudão', label: 'Lance (referência)', el: () => <Lance.Lance /> },
  lance_tipo: { group: 'Lance e Sortudão', label: '1 · Tipo de lance', el: () => <Lance.LanceTipo /> },
  lance_embutido: { group: 'Lance e Sortudão', label: '2 · Lance embutido', el: () => <Lance.LanceEmbutido /> },
  lance_valor: { group: 'Lance e Sortudão', label: '3 · Valor ofertado', el: () => <Lance.LanceValor /> },
  lance_amort: { group: 'Lance e Sortudão', label: '4 · Amortização', el: () => <Lance.LanceAmort /> },
  lance_recursos: { group: 'Lance e Sortudão', label: '5 · Recursos próprios', el: () => <Lance.LanceRecursos /> },
  lance_resumo: { group: 'Lance e Sortudão', label: 'Resumo do lance', el: () => <Lance.LanceResumo /> },
  lance_sucesso: { group: 'Lance e Sortudão', label: 'Lance ofertado', el: () => <Lance.LanceSucesso /> },
  lance_info_livre: { group: 'Lance e Sortudão', label: 'Info · Lance livre', el: () => <Lance.LanceInfoLivre /> },
  lance_info_embutido: { group: 'Lance e Sortudão', label: 'Info · Lance embutido', el: () => <Lance.LanceInfoEmbutido /> },
  meus_lances: { group: 'Lance e Sortudão', label: 'Meus lances', el: () => <Lance.MeusLances /> },
  sortudao: { group: 'Lance e Sortudão', label: 'Sortudão', el: () => <Sorte.Sortudao /> },
  sortudao_resultados: { group: 'Lance e Sortudão', label: 'Sortudão · resultados', el: () => <Sorte.SortudaoResultados /> },
  // Solicitações
  solicitacoes: { group: 'Solicitações', label: 'Solicitações', el: () => <Solic.Solicitacoes /> },
  registrar_chamado: { group: 'Solicitações', label: 'Registrar chamado', el: () => <Solic.RegistrarChamado /> },
  chamado_form: { group: 'Solicitações', label: 'Chamado · formulário', el: () => <Solic.ChamadoForm /> },
  chamado_enviar: { group: 'Solicitações', label: 'Chamado · enviar documento', el: () => <Solic.ChamadoEnviar /> },
  meus_chamados: { group: 'Solicitações', label: 'Meus chamados', el: () => <Solic.MeusChamados /> },
  uso_credito: { group: 'Solicitações', label: 'Uso do crédito', el: () => <Solic.UsoCredito /> },
  cancelamento: { group: 'Solicitações', label: 'Regras de cancelamento', el: () => <Solic.Cancelamento /> },
  transferencia: { group: 'Solicitações', label: 'Transferência de cota', el: () => <Solic.Transferencia /> },
  substituicao: { group: 'Solicitações', label: 'Substituição de garantia', el: () => <Solic.Substituicao /> },
  // Jornada de vendas
  v_objetivo: { group: 'Jornada de vendas', label: '1 · Objetivo', el: () => <Vendas.Objetivo /> },
  v_simulacao: { group: 'Jornada de vendas', label: '2 · Simulação', el: () => <Vendas.Simulacao /> },
  v_revisar: { group: 'Jornada de vendas', label: '3 · Revisar informações', el: () => <Vendas.Revisar /> },
  v_cotas: { group: 'Jornada de vendas', label: '4 · Selecione a cota', el: () => <Vendas.SelecioneCota /> },
  v_cota_detalhe: { group: 'Jornada de vendas', label: 'Detalhes da cota', el: () => <Vendas.CotaDetalhe /> },
  v_contrato: { group: 'Jornada de vendas', label: '5 · Revise o contrato', el: () => <Vendas.ReviseContrato /> },
  v_sucesso: { group: 'Jornada de vendas', label: 'Contratação realizada', el: () => <Vendas.VendaSucesso /> },
}
