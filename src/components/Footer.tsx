'use client'

import { LINKS_LEGAIS, abrirPreferenciasCookies } from '@/lib/cookies'

const estiloLink: React.CSSProperties = { color: 'inherit', textDecoration: 'none', opacity: 0.85 }

// Rodapé das telas da área de usuários: termos, políticas e "Gerenciar cookies"
export default function Footer() {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '2rem 1.5rem',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        color: 'var(--c-text-3)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem 1.25rem',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span>© {new Date().getFullYear()} Plura</span>
      {LINKS_LEGAIS.map((l) => (
        <a key={l.href} href={l.href} style={estiloLink}>
          {l.rotulo}
        </a>
      ))}
      <button type="button" onClick={abrirPreferenciasCookies} style={{ ...estiloLink, background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer' }}>
        Gerenciar cookies
      </button>
    </footer>
  )
}
