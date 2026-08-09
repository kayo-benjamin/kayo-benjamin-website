# Portfólio Kayo Benjamin

Portfólio profissional full-stack construído com React, TypeScript, Vite e Vercel Functions. A interface consome uma API própria; catálogo, filtros de domínio, validação e entrega de contatos ficam no backend.

## Arquitetura

- `src/components`: apresentação e interação de UI.
- `src/services` e `src/hooks`: cliente HTTP e estado de carregamento.
- `src/shared`: contratos serializáveis compartilhados entre cliente e servidor.
- `src/server`: regras de catálogo, validação de contato, controladores e adaptador de desenvolvimento local.
- `api`: adaptadores Vercel Functions para `/api/portfolio`, `/api/projects`, `/api/repositories`, `/api/contact` e `/api/health`.

## Desenvolvimento

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

O Vite também disponibiliza a API localmente, então frontend e backend funcionam em `http://localhost:5173` sem serviço externo.

## Variáveis de ambiente

| Variável | Onde usar | Finalidade |
| --- | --- | --- |
| `VITE_SITE_URL` | Vercel e local | URL canônica usada por canonical, Open Graph e JSON-LD. |
| `CONTACT_WEBHOOK_URL` | Somente servidor | Endpoint do provedor que recebe contatos. |
| `CONTACT_WEBHOOK_SECRET` | Somente servidor | Token Bearer opcional do webhook. |
| `ALLOWED_ORIGINS` | Somente servidor | Lista opcional, separada por vírgulas, de origens aceitas pelo formulário. |

Sem `CONTACT_WEBHOOK_URL`, a API responde explicitamente que o envio está indisponível; ela nunca confirma uma mensagem que não foi entregue.

## Qualidade

```bash
npm run lint
npm run test
npm run build
npm run check
```

## Deploy na Vercel

1. Importe o repositório na Vercel.
2. Defina `VITE_SITE_URL` com o domínio de produção e configure os segredos do webhook nos ambientes necessários.
3. Use `npm run check` como comando de verificação antes do deploy.

O `vercel.json` aplica cabeçalhos de segurança e a versão de Node é fixada em `24.x` no `package.json`.
