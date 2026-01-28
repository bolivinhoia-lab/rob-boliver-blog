# Agendamento Cron para Automação YouTube -> Blog

Para garantir que o blog do Rob Boliver seja atualizado regularmente com os novos vídeos do YouTube, configuramos o seguinte cronograma.

## Horário e Frequência

O script de monitoramento deve rodar nos seguintes dias e horários:
- **Dias:** Segunda, Quarta e Sexta-feira
- **Horário:** 09:00 AM (Dublin Time - Europe/Dublin)

## Comandos Cron

Dependendo do ambiente, use uma das opções abaixo:

### Opção 1: Servidor Linux (Crontab)
Como o servidor opera em UTC, precisamos ajustar para o horário de Dublin (atualmente igual ao UTC no inverno, mas UTC+1 no verão). Para simplificar e garantir a execução às 09:00 UTC (que atende bem):

```cron
0 9 * * 1,3,5 /usr/bin/node /home/node/clawd/projects/rob-boliver-blog/automation/youtube-monitor.js >> /home/node/clawd/projects/rob-boliver-blog/automation/monitor.log 2>&1
```

### Opção 2: Via Clawdbot (Recomendado)
Para que o Clawdbot gerencie a execução e possa reagir às notificações de novos vídeos:

```bash
clawdbot cron add --name "youtube-monitor" --schedule "0 9 * * 1,3,5" --command "node /home/node/clawd/projects/rob-boliver-blog/automation/youtube-monitor.js"
```

## Notas
- O script `youtube-monitor.js` mantém seu próprio estado em `youtube-monitor-state.json`.
- Logs de execução são salvos em `monitor.log` para auditoria.
