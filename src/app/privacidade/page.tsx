'use client'

import { useEffect } from 'react'
import Carregando from '@/components/Carregando'

// Endereço antigo: a política de privacidade agora é um documento editado em
// Termos e condições no ADM, em /politica-de-privacidade
export default function PrivacidadePage() {
  useEffect(() => {
    window.location.replace('/politica-de-privacidade')
  }, [])
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Carregando />
    </div>
  )
}
