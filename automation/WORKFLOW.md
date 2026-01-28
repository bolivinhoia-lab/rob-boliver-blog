# Documentação do Fluxo de Automação: YouTube para Blog

Este documento descreve como funciona o sistema de automação para transformar vídeos do YouTube em posts de blog otimizados para o Rob Boliver.

## 1. Visão Geral do Sistema

O sistema é composto por três etapas principais:
1.  **Monitoramento:** Um script vigia o canal do YouTube via RSS.
2.  **Geração:** O Gemini AI processa o conteúdo do vídeo e gera o post.
3.  **Aprovação:** O Rob recebe uma notificação e aprova a publicação.

## 2. Fluxo Passo a Passo

1.  **Detecção:** O script `youtube-monitor.js` roda via cron (Seg/Qua/Sex às 09:00).
2.  **Identificação:** Se um novo vídeo ID for encontrado (comparado com `youtube-monitor-state.json`), o processo inicia.
3.  **Processamento AI:**
    - O Clawdbot chama o `geminiService.ts`.
    - O Gemini acessa a URL do vídeo (grounding).
    - Cria Título, Meta Descrição, Conteúdo Markdown e CTA.
4.  **Notificação Telegram:** O Clawdbot envia uma mensagem para o Rob:
    > 🆕 **Novo vídeo detectado!**
    > Título: [Título do Vídeo]
    >
    > Estive trabalhando e já preparei um rascunho de blog post otimizado para SEO.
    >
    > [BOTÃO: Visualizar Rascunho] [BOTÃO: Publicar Agora]
5.  **Aprovação:**
    - O Rob clica em "Visualizar" para ver o texto no Canvas do Clawdbot.
    - O Rob pode pedir ajustes ("mude o tom para mais informativo") ou aprovar.
6.  **Publicação:**
    - Após o "OK", o Clawdbot usa o Supabase para salvar o post na tabela de posts do blog.

## 3. Configurações de SEO (Integradas)

O sistema utiliza o `gemini-2.0-flash` com as seguintes diretrizes configuradas:
- **Tone:** Definido conforme o vídeo (ou manual).
- **SEO Semântico:** Pesquisa em tempo real via Google Search integrada no Gemini.
- **Formatação:** Markdown pronto para o CMS.

## 4. Manutenção

- Scripts localizados em: `/home/node/clawd/projects/rob-boliver-blog/automation/`
- Estado do monitor: `youtube-monitor-state.json`
- Logs: `monitor.log`
