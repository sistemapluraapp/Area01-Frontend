'use client'

import { useEffect, useRef, useState } from 'react'
import Portal from '@/components/Portal'
import { useFocoPreso } from '@/lib/useFocoPreso'
import { EVENTO_ABRIR_COOKIES, obterConsentimento, salvarConsentimento } from '@/lib/cookies'

// Aviso de cookies: aparece na primeira visita (landing e área de usuários)
// com Aceitar, Recusar e Personalizar. O link "Gerenciar cookies" do rodapé
// reabre as preferências a qualquer momento.

const botaoBase: React.CSSProperties = {
  padding: '0.625rem 1rem',
  borderRadius: '0.75rem',
  font: 'inherit',
  fontSize: '0.875rem',
  fontWeight: 700,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
}
const botaoPrimario: React.CSSProperties = { ...botaoBase, border: 'none', background: 'var(--c-text-blue)', color: '#fff' }
const botaoSecundario: React.CSSProperties = {
  ...botaoBase,
  border: '1px solid var(--c-btn-secondary-border)',
  background: 'var(--c-btn-secondary-bg)',
  color: 'var(--c-btn-secondary-text)',
}

export default function AvisoCookies() {
  const [aviso, setAviso] = useState(false)
  const [preferencias, setPreferencias] = useState(false)

  useEffect(() => {
    if (!obterConsentimento()) setAviso(true)
    const abrir = () => setPreferencias(true)
    window.addEventListener(EVENTO_ABRIR_COOKIES, abrir)
    return () => window.removeEventListener(EVENTO_ABRIR_COOKIES, abrir)
  }, [])

  function decidir(estatisticas: boolean) {
    salvarConsentimento(estatisticas)
    setAviso(false)
    setPreferencias(false)
  }

  return (
    <>
      {aviso && !preferencias && (
        <Portal>
          <section
            role="region"
            aria-label="Aviso de cookies"
            style={{
              position: 'fixed',
              left: '1rem',
              right: '1rem',
              bottom: '1rem',
              zIndex: 2147483000,
              maxWidth: '960px',
              margin: '0 auto',
              padding: '1rem 1.25rem',
              borderRadius: '1rem',
              background: 'var(--c-glass-bg-lg)',
              color: 'var(--c-text-1)',
              border: 'var(--c-border-lg)',
              boxShadow: 'var(--c-shadow-lg)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem 1.25rem',
              alignItems: 'center',
              fontSize: '0.9375rem',
              lineHeight: 1.5,
            }}
          >
            <p style={{ margin: 0, flex: '1 1 320px' }}>
              Usamos cookies essenciais para o site funcionar e, com a sua permissão, estatísticas anônimas de visita para melhorar a
              Plura. Saiba mais na{' '}
              <a href="/politica-de-cookies" style={{ color: 'var(--c-text-blue)', fontWeight: 600 }}>
                Política de Cookies
              </a>
              .
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button type="button" style={botaoSecundario} onClick={() => setPreferencias(true)}>
                Personalizar
              </button>
              <button type="button" style={botaoSecundario} onClick={() => decidir(false)}>
                Recusar
              </button>
              <button type="button" style={botaoPrimario} onClick={() => decidir(true)}>
                Aceitar
              </button>
            </div>
          </section>
        </Portal>
      )}
      {preferencias && <ModalPreferencias onFechar={() => setPreferencias(false)} onSalvar={decidir} />}
    </>
  )
}

function ModalPreferencias({ onFechar, onSalvar }: { onFechar: () => void; onSalvar: (estatisticas: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [estatisticas, setEstatisticas] = useState(() => obterConsentimento()?.estatisticas ?? false)
  useFocoPreso(ref)

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && onFechar()
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [onFechar])

  return (
    <Portal>
      <div
        onClick={(e) => e.target === e.currentTarget && onFechar()}
        style={{ position: 'fixed', inset: 0, zIndex: 2147483001, background: 'rgba(17,24,39,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
      >
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookies-titulo"
          style={{ width: '100%', maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto', borderRadius: '1.25rem', background: 'var(--c-glass-bg-lg)', color: 'var(--c-text-1)', boxShadow: 'var(--c-shadow-lg)', padding: '1.5rem', fontSize: '0.9375rem', lineHeight: 1.55 }}
        >
          <h2 id="cookies-titulo" style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', fontWeight: 800 }}>
            Preferências de cookies
          </h2>
          <p style={{ margin: '0 0 1rem', color: 'var(--c-text-2)' }}>
            Escolha quais categorias você permite. Você pode mudar isso a qualquer momento em “Gerenciar cookies”, no rodapé.
          </p>

          <Categoria titulo="Essenciais" descricao="Login, segurança, suas preferências de acessibilidade e tema e o registro desta escolha. Sem eles o site não funciona." >
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--c-text-2)' }}>Sempre ativos</span>
          </Categoria>

          <Categoria titulo="Estatísticas" descricao="Contagem anônima de visitas e cliques para sabermos quais páginas são mais úteis. Não identifica você e não é usada para publicidade.">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}>
              <input type="checkbox" role="switch" checked={estatisticas} onChange={(e) => setEstatisticas(e.target.checked)} style={{ width: '1.125rem', height: '1.125rem' }} />
              {estatisticas ? 'Ativo' : 'Inativo'}
            </label>
          </Categoria>

          <p style={{ margin: '0.75rem 0 1.25rem', fontSize: '0.875rem' }}>
            <a href="/politica-de-cookies" style={{ color: 'var(--c-text-blue)', fontWeight: 600 }}>
              Ler a Política de Cookies
            </a>
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <button type="button" style={botaoSecundario} onClick={() => onSalvar(false)}>
              Recusar opcionais
            </button>
            <button type="button" style={botaoSecundario} onClick={() => onSalvar(estatisticas)}>
              Salvar escolhas
            </button>
            <button type="button" style={botaoPrimario} onClick={() => onSalvar(true)}>
              Aceitar todos
            </button>
          </div>
        </div>
      </div>
    </Portal>
  )
}

function Categoria({ titulo, descricao, children }: { titulo: string; descricao: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: '0.875rem 1rem', borderRadius: '0.875rem', border: 'var(--c-border)', marginBottom: '0.625rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{titulo}</h3>
        {children}
      </div>
      <p style={{ margin: '0.375rem 0 0', fontSize: '0.875rem', color: 'var(--c-text-2)' }}>{descricao}</p>
    </div>
  )
}
