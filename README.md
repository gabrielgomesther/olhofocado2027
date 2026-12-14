# Olho Focado — Web PWA (v4.1 · Offline & GitHub Pages)

Versão completa para Web, **instalável como aplicativo (PWA)** em Android, iPhone/iPad, Windows, macOS e Linux, com funcionamento **100% offline** (inclusive o motor de estilos em `./vendor/tailwindcss.js` e o Service Worker em `./sw.js`).

## O que esta versão inclui

- **100% Offline (Service Worker v4.1):** após o primeiro acesso, tudo funciona sem internet (Modo Avião incluído).
- **Compatível com seus backups `.json`:** importe diretamente o backup exportado do app Android em **Ajustes → Restaurar Backup Externo (.json)** sem perder nenhum dia, RPD, nota ou marco.
- **Modo Foco em Hábitos (Sem Pressão de Sequências):** opção em **Ajustes** (ou no topo da tela inicial) para ocultar contadores de derrotas/sequências e focar apenas na construção de hábitos positivos do dia.
- **Urge Surfing com Modo Mínimo (3 min):** além dos ciclos de 10, 12 e 15 minutos, inclui a opção rápida de 3 minutos para dias de cansaço.
- **RPD Clássico (5 passos), Diário HALT, Oração Diária, Jejum Semanal (24h), Ciclo Bíblico de 90 Dias, Player de Áudios Offline e Cofre de Backups.**

## Como publicar no GitHub Pages (passo a passo)

1. Acesse [github.com/new](https://github.com/new) e crie um repositório (por exemplo, `olho-focado`).
   - Pode ser **Público** (GitHub Pages gratuito). *Observação: seus dados pessoais nunca vão para o GitHub — ficam salvos apenas no `localStorage` do seu próprio dispositivo.*
2. Descompacte o arquivo `OlhoFocado_PWA_GitHubPages.zip` no seu computador.
3. No repositório recém-criado, clique em **Add file → Upload files** e arraste **todos os arquivos e pastas** que estão dentro do ZIP (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `README.md`, pasta `icons/`, pasta `js/` e pasta `vendor/`).
4. Clique em **Commit changes**.
5. Vá em **Settings → Pages** (no menu lateral esquerdo do repositório).
6. Em **Build and deployment → Source**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, e clique em **Save**.
7. Aguarde cerca de 1 a 2 minutos. O GitHub exibirá o endereço do seu app:
   `https://SEU-USUARIO.github.io/olho-focado/`

## Como instalar como aplicativo (PWA)

- **Android (Chrome ou Edge):** abra o link do GitHub Pages e toque no botão **📲 Instalar** no topo do app (ou menu `⋮` → *Adicionar à tela inicial* / *Instalar aplicativo*).
- **Windows / macOS (Chrome ou Edge):** abra o link e clique em **📲 Instalar** no cabeçalho (ou no ícone de instalação na barra de endereços).
- **iPhone / iPad (Safari):** abra o link no Safari, toque em **Compartilhar** (quadrado com seta para cima) → **Adicionar à Tela de Início**.

## Sincronizando dados entre dispositivos

Como o aplicativo é 100% privado e sem servidor externo, seus registros ficam armazenados localmente no navegador/dispositivo. Para levar seu histórico para outro aparelho (ou trazer do app Android), use **Ajustes → Exportar / Restaurar Backup (.json)**.
