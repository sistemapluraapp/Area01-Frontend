'use client'

import { useEffect, useState } from 'react'
import { LandingSite } from '@/landing/LandingSite'
import { carregarSite, siteVazio, type DadosSite } from '@/landing/dados'
import Carregando from '@/components/Carregando'
import TextoRico from '@/components/TextoRico'
import type { Termo } from '@/components/CheckboxTermos'
import { api } from '@/lib/api'
import { abrirPreferenciasCookies } from '@/lib/cookies'

// Página pública de um documento legal (Termos de Uso, Política de Privacidade,
// Política de Cookies). O texto é editado no ADM em Comunicação → Termos e
// condições, grupo "Documentos do site".
export default function DocumentoLegal({ chave, tituloPadrao }: { chave: string; tituloPadrao: string }) {
  const [dados, setDados] = useState<DadosSite | null>(null)
  const [termo, setTermo] = useState<Termo | null>(null)
  const [falha, setFalha] = useState(false)

  useEffect(() => {
    carregarSite().then(setDados).catch(() => setDados(siteVazio()))
    api.termo(chave).then(setTermo).catch(() => setFalha(true))
  }, [chave])

  if (!dados) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Carregando /></div>
  const titulo = termo?.titulo ?? tituloPadrao
  return (
    <LandingSite dados={dados} titulo={titulo}>
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-16">
        <h1 className="fp-heading fp-h2">{titulo}</h1>
        {termo && (
          <p className="mt-2 text-sm opacity-70">
            Última atualização: {new Date(termo.atualizado_em).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        )}
        <div className="fp-prose mt-8">
          {termo ? (
            <TextoRico valor={termo.conteudo_html} />
          ) : falha ? (
            <p role="alert">Não foi possível carregar este documento agora. Tente novamente em instantes.</p>
          ) : (
            <p aria-live="polite">Carregando…</p>
          )}
        </div>
        {chave === 'termos_cookies' && (
          <button
            type="button"
            onClick={abrirPreferenciasCookies}
            className="mt-8 rounded-full bg-[var(--fp-primary)] px-5 py-2.5 font-semibold text-white hover:opacity-90"
          >
            Gerenciar cookies
          </button>
        )}
      </article>
    </LandingSite>
  )
}
