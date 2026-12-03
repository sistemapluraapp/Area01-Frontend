// Consentimento de cookies (LGPD). A escolha fica no próprio navegador; os
// textos da Política de Cookies são editados no ADM (Termos e condições).
//
// Categorias:
//  - essenciais: sempre ativos (login, preferências de acessibilidade e tema,
//    a própria escolha de cookies)
//  - estatisticas: contagem anônima de visitas e cliques da landing (Tracker)

export interface Consentimento {
  versao: number
  estatisticas: boolean
  decidido_em: string
}

const CHAVE = 'plura_consentimento_cookies'
// Suba a versão quando mudarem as categorias: o aviso volta a aparecer para todos
const VERSAO = 1

/** Disparado em window quando a escolha muda (detail: Consentimento) */
export const EVENTO_CONSENTIMENTO = 'plura:consentimento-cookies'
/** Disparado em window para abrir as preferências (link "Gerenciar cookies") */
export const EVENTO_ABRIR_COOKIES = 'plura:abrir-cookies'

export function obterConsentimento(): Consentimento | null {
  if (typeof window === 'undefined') return null
  try {
    const c = JSON.parse(localStorage.getItem(CHAVE) || 'null') as Consentimento | null
    return c && c.versao === VERSAO ? c : null
  } catch {
    return null
  }
}

export function salvarConsentimento(estatisticas: boolean): Consentimento {
  const c: Consentimento = { versao: VERSAO, estatisticas, decidido_em: new Date().toISOString() }
  try {
    localStorage.setItem(CHAVE, JSON.stringify(c))
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENTO_CONSENTIMENTO, { detail: c }))
  return c
}

export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR_COOKIES))
}

/** Links legais do rodapé (mesma ordem em todos os rodapés) */
export const LINKS_LEGAIS = [
  { href: '/termos-de-uso', rotulo: 'Termos de Uso' },
  { href: '/politica-de-privacidade', rotulo: 'Política de Privacidade' },
  { href: '/politica-de-cookies', rotulo: 'Política de Cookies' },
] as const
