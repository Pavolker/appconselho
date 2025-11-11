<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Aplicativo: Alta Performance para Colegiados na Era IA

Este projeto é um SPA em React + Vite. Abaixo estão instruções para rodar localmente e fazer deploy na Netlify.

## Run Locally

**Pré-requisitos:** Node.js


1. Instalar dependências:
   `npm install --cache ./node_modules/.npm-cache`
2. Variáveis em [.env.local](.env.local):
   - `CONTACT_WEBHOOK_URL` (opcional, para envio do formulário de contato)
   - `GEMINI_API_KEY` (opcional, reservado para futura integração)
3. Rodar o app:
   `npm run dev`

## Deploy na Netlify

1. Faça push do projeto para um repositório (GitHub/GitLab/Bitbucket).
2. No painel da Netlify, clique em “Add new site” → “Import an existing project”.
3. Selecione o repositório e configure o build:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Em “Site settings” → “Build & deploy” → “Environment”, adicione as variáveis:
   - `CONTACT_WEBHOOK_URL`
   - `GEMINI_API_KEY` (se necessário)
5. Deploy.

Observações:
- O arquivo `netlify.toml` já está configurado com o comando de build e o redirecionamento SPA (`/* -> /index.html 200`).
- Caso precise alterar variáveis de ambiente, faça pelo painel da Netlify (não commitar segredos).
