# Area01-Frontend

Frontend da **Área 01 (Usuário/Público)** da Plura — Next.js 15 (export estático) em
Cloudflare Pages, publicado em `plura.app.br`.

Referência de UI/UX: repositório de prototipação `marcosoliveiramaster/plura`,
reimplementado aqui consumindo o backend desta área (Area01-Backend), nunca o Supabase direto.

## Telas
`/` landing page · `/buscar` busca com filtros e busca por voz · `/pagina?id=` página pública ·
`/agenda`, `/eventos` agenda cultural · `/perfil` · `/login`, `/signup`, `/conta-confirmada`,
`/esqueci-senha`, `/redefinir-senha` · `/sessao` (recebe a sessão de outra área) ·
`/verificar` verificação de certificado · `/privacidade`

Como o export é estático, IDs vão na query string (`/pagina?id=…`), não em segmentos dinâmicos.

## Estrutura
```
src/app/            rotas (App Router)
src/components/     UI; components/pagina/* = seções da página pública
src/landing/        renderizador da landing (landing/shared é cópia do Area04-Frontend)
src/lib/api.ts      cliente HTTP: Bearer token, refresh automático, ApiError
src/lib/auth.ts     sessão no localStorage
src/lib/area02.ts   link “Gerenciar” → login.plura.app.br/sessao#… (sessão no fragmento da URL)
redirect-plura/     site estático do projeto Pages "aplura"
```

Acessibilidade: VLibras sob demanda, leitura em voz alta, tamanho de texto, reduzir
animações, modo escuro, tradução (Google) e foco preso em modais.

## Rodar localmente
```
npm install
NEXT_PUBLIC_BACKEND_URL=http://localhost:8787 npm run dev
npm run build        # gera out/
```

## Variáveis
| Nome | Descrição |
|---|---|
| `NEXT_PUBLIC_BACKEND_URL` | URL do Area01-Backend |
| `NEXT_PUBLIC_AREA02_FRONTEND_URL` | Painel B2B (padrão `https://login.plura.app.br`) |
| `NEXT_PUBLIC_AREA02_BACKEND_URL` | Usado para listar colaborações (padrão `area02-backend…workers.dev`) |

O backend pode responder `429` (`limite_tentativas`) em login/cadastro após 20 tentativas
por minuto; a mensagem vem pronta no campo `error`.

## Deploy
Push em `main`/`claude/great-franklin-kisti3` → Pages `area01-frontend` (branch `main`);
branches de teste → branch `teste`. `deploy-plura-alias.yml` publica `redirect-plura/` no projeto `aplura`.
Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
