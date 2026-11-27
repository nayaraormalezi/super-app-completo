import { ReactElement } from 'react'
import * as Pos from './screens/pos'
import * as Lance from './screens/lance'
import * as Solic from './screens/solic'
import * as Vendas from './screens/vendas'
import * as Core from './screens/core'
import * as Fin from './screens/fin'

export interface Def { label: string; group: string; el: () => ReactElement }

export const SCREENS: Record<string, Def> = {
  // Onboarding
  welcome: { group: 'Onboarding', label: 'Onboarding (carrossel)', el: () => <Core.Onboarding /> },
  // Núcleo pós-venda
  consorcio: { group: 'Núcleo pós-venda', label: 'Consórcio (home)', el: () => <Core.Consorcio /> },
  cotas: { group: 'Núcleo pós-venda', label: 'Minhas cotas', el: () => <Core.Cotas /> },
  filtros: { group: 'Núcleo pós-venda', label: 'Filtros', el: () => <Core.Filtros /> },
  info_valores: { group: 'Núcleo pós-venda', label: 'Informações (valores)', el: () => <Core.InfoValores /> },
  faq_cotas: { group: 'Núcleo pós-venda', label: 'FAQ · Como encontro minhas cotas', el: () => <Core.FaqCotas /> },
  cota_home: { group: 'Núcleo pós-venda', label: 'Home da cota', el: () => <Core.CotaHome /> },
  contrato: { group: 'Núcleo pós-venda', label: 'Contrato', el: () => <Core.Contrato /> },
  informacoes: { group: 'Núcleo pós-venda', label: 'Informações', el: () => <Pos.Informacoes /> },
  info_page: { group: 'Núcleo pós-venda', label: 'Informação (genérica)', el: () => <Pos.InfoGeneric /> },
  // Assembleias
  assembleias: { group: 'Assembleias', label: 'Assembleias', el: () => <Core.Assembleias /> },
  assembleia_historico: { group: 'Assembleias', label: 'Histórico de lances livres', el: () => <Core.HistoricoLances /> },
  assembleia_resultados: { group: 'Assembleias', label: 'Resultado das assembleias', el: () => <Core.Resultados /> },
  assembleia_atas: { group: 'Assembleias', label: 'Ata das assembleias', el: () => <Core.Atas /> },
  assembleia_calendario: { group: 'Assembleias', label: 'Calendário das assembleias', el: () => <Core.Calendario /> },
  assembleia_etapas: { group: 'Assembleias', label: 'Etapas da assembleia', el: () => <Core.Etapas /> },
  // Financeiro
  financeiro: { group: 'Financeiro', label: 'Financeiro', el: () => <Fin.Financeiro /> },
  financeiro_pagar: { group: 'Financeiro', label: 'Pagamento de parcela', el: () => <Fin.Pagar /> },
  financeiro_quitar: { group: 'Financeiro', label: 'Quitar consórcio', el: () => <Fin.Quitar /> },
  financeiro_quitar_info: { group: 'Financeiro', label: 'Quitar · Importante', el: () => <Fin.QuitarInfo /> },
  financeiro_forma: { group: 'Financeiro', label: 'Alterar forma de pagamento', el: () => <Fin.FormaPagamento /> },
  financeiro_forma_conta: { group: 'Financeiro', label: 'Débito em conta · dados', el: () => <Fin.FormaConta /> },
  financeiro_forma_ok: { group: 'Financeiro', label: 'Forma alterada', el: () => <Fin.FormaOk /> },
  financeiro_antecipar: { group: 'Financeiro', label: 'Antecipar saldo devedor', el: () => <Fin.Antecipar /> },
  financeiro_antecipar_reducao: { group: 'Financeiro', label: 'Antecipar · redução', el: () => <Fin.AnteciparReducao /> },
  financeiro_antecipar_info: { group: 'Financeiro', label: 'Antecipar · Importante', el: () => <Fin.AnteciparInfo /> },
  financeiro_extrato: { group: 'Financeiro', label: 'Extrato', el: () => <Fin.Extrato /> },
  financeiro_informe: { group: 'Financeiro', label: 'Informe de rendimentos', el: () => <Fin.Informe /> },
  financeiro_historico: { group: 'Financeiro', label: 'Histórico de pagamentos', el: () => <Fin.Historico /> },
  financeiro_status: { group: 'Financeiro', label: 'Status do pagamento', el: () => <Fin.StatusPagamento /> },
  // Lance e Sortudão
  lance: { group: 'Lance e Sortudão', label: 'Lance (referência)', el: () => <Lance.Lance /> },
  lance_tipo: { group: 'Lance e Sortudão', label: '1 · Tipo de lance', el: () => <Lance.LanceTipo /> },
  lance_modo: { group: 'Lance e Sortudão', label: '2 · Como deseja ofertar', el: () => <Lance.LanceModo /> },
  lance_valor: { group: 'Lance e Sortudão', label: '3 · Valor / percentual', el: () => <Lance.LanceValor /> },
  lance_amort: { group: 'Lance e Sortudão', label: '4 · Amortização + recurso próprio', el: () => <Lance.LanceAmort /> },
  lance_resumo: { group: 'Lance e Sortudão', label: 'Resumo do lance', el: () => <Lance.LanceResumo /> },
  lance_sucesso: { group: 'Lance e Sortudão', label: 'Lance ofertado', el: () => <Lance.LanceSucesso /> },
  lance_info_livre: { group: 'Lance e Sortudão', label: 'Info · Lance livre', el: () => <Lance.LanceInfoLivre /> },
  lance_info_fixo: { group: 'Lance e Sortudão', label: 'Info · Lance fixo', el: () => <Lance.LanceInfoFixo /> },
  lance_info_embutido: { group: 'Lance e Sortudão', label: 'Info · Lance embutido', el: () => <Lance.LanceInfoEmbutido /> },
  meus_lances: { group: 'Lance e Sortudão', label: 'Meus lances', el: () => <Lance.MeusLances /> },
  meus_lances_info: { group: 'Lance e Sortudão', label: 'Sobre meus lances', el: () => <Lance.MeusLancesInfo /> },
  lance_detalhe: { group: 'Lance e Sortudão', label: 'Detalhe do lance', el: () => <Lance.LanceDetalhe /> },
  lance_pagar: { group: 'Lance e Sortudão', label: 'Pagar lance', el: () => <Lance.LancePagar /> },
  lance_boleto: { group: 'Lance e Sortudão', label: 'Boleto do lance', el: () => <Lance.LanceBoleto /> },
  offer: { group: 'Lance e Sortudão', label: 'Consórcio Sortudão', el: () => <Core.Offer /> },
  // Solicitações
  solicitacoes: { group: 'Solicitações', label: 'Solicitações', el: () => <Solic.Solicitacoes /> },
  registrar_chamado: { group: 'Solicitações', label: 'Registrar chamado', el: () => <Solic.RegistrarChamado /> },
  chamado_categoria: { group: 'Solicitações', label: 'Chamado · categoria', el: () => <Solic.ChamadoCategoria /> },
  chamado_form: { group: 'Solicitações', label: 'Chamado · formulário', el: () => <Solic.ChamadoForm /> },
  chamado_enviar: { group: 'Solicitações', label: 'Vamos começar (anexo)', el: () => <Solic.ChamadoEnviar /> },
  doc_selecionar: { group: 'Solicitações', label: 'Selecionar documento', el: () => <Solic.DocSelecionar /> },
  doc_confirmar: { group: 'Solicitações', label: 'Confirmar documento', el: () => <Solic.DocConfirmar /> },
  doc_sucesso: { group: 'Solicitações', label: 'Documento enviado', el: () => <Solic.DocSucesso /> },
  meus_chamados: { group: 'Solicitações', label: 'Meus chamados', el: () => <Solic.MeusChamados /> },
  chamado_detalhe: { group: 'Solicitações', label: 'Detalhe do chamado', el: () => <Solic.ChamadoDetalhe /> },
  uso_credito: { group: 'Solicitações', label: 'Uso do crédito', el: () => <Solic.UsoCredito /> },
  transferencia: { group: 'Solicitações', label: 'Transferência de cota', el: () => <Solic.Transferencia /> },
  substituicao: { group: 'Solicitações', label: 'Substituição de garantia', el: () => <Solic.Substituicao /> },
  cancelamento: { group: 'Solicitações', label: 'Cancelamento (3 variações)', el: () => <Solic.Cancelamento /> },
  externo: { group: 'Solicitações', label: 'Saída p/ WhatsApp/chat', el: () => <Solic.Externo /> },
  // Jornada de vendas
  v_home: { group: 'Jornada de vendas', label: 'Home (sem cotas)', el: () => <Vendas.VendasHome /> },
  v_objetivo: { group: 'Jornada de vendas', label: '1 · Objetivo', el: () => <Vendas.Objetivo /> },
  v_simulacao: { group: 'Jornada de vendas', label: '2 · Simulação', el: () => <Vendas.Simulacao /> },
  v_revisar: { group: 'Jornada de vendas', label: '3 · Revisar (cupom / cônjuge)', el: () => <Vendas.Revisar /> },
  v_dados: { group: 'Jornada de vendas', label: 'Confira seus dados (mini app)', el: () => <Vendas.DadosCadastro /> },
  v_cotas: { group: 'Jornada de vendas', label: '4 · Selecione a cota', el: () => <Vendas.SelecioneCota /> },
  v_filtros: { group: 'Jornada de vendas', label: 'Filtros de cotas', el: () => <Vendas.VFiltros /> },
  v_cota_detalhe: { group: 'Jornada de vendas', label: 'Detalhes da cota', el: () => <Vendas.CotaDetalhe /> },
  v_seguro: { group: 'Jornada de vendas', label: 'Seguro prestamista', el: () => <Vendas.Seguro /> },
  v_pagamento: { group: 'Jornada de vendas', label: '5 · Dados de pagamento', el: () => <Vendas.DadosPagamento /> },
  v_contrato: { group: 'Jornada de vendas', label: 'Revise o contrato', el: () => <Vendas.ReviseContrato /> },
  v_adesao: { group: 'Jornada de vendas', label: 'Pagar parcela de adesão', el: () => <Vendas.Adesao /> },
  v_adesao_info: { group: 'Jornada de vendas', label: 'Info · Parcela de adesão', el: () => <Vendas.AdesaoInfo /> },
  v_boleto: { group: 'Jornada de vendas', label: 'Aguardando boleto', el: () => <Vendas.Boleto /> },
  v_sucesso: { group: 'Jornada de vendas', label: 'Contratação realizada (débito)', el: () => <Vendas.VendaSucesso /> },
  v_minhas: { group: 'Jornada de vendas', label: 'Home com cota nova', el: () => <Vendas.MinhasCotasNova /> },
  v_cota_nova: { group: 'Jornada de vendas', label: 'Home da cota nova', el: () => <Vendas.CotaNova /> },
  v_financeiro_novo: { group: 'Jornada de vendas', label: 'Financeiro (cota nova)', el: () => <Vendas.FinanceiroNovo /> },
}
