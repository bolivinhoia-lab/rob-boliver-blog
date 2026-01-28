#!/usr/bin/env node

/**
 * YouTube RSS Monitor for Rob Boliver Blog
 * 
 * Este script verifica o feed RSS do YouTube para novos vídeos.
 * Se um novo vídeo for detectado, ele armazena os dados para processamento
 * e envia uma notificação (simulada via log/stdout para o Clawdbot processar).
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

// Configurações
const CHANNEL_ID = 'UCWsePDWLUxK6Kg6VrIS4o7g';
const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const PROJECT_ROOT = '/home/node/clawd/projects/rob-boliver-blog';
const STATE_FILE = path.join(PROJECT_ROOT, 'youtube-monitor-state.json');

async function fetchRSS(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => resolve(data));
            res.on('error', reject);
        }).on('error', reject);
    });
}

function parseXML(xml) {
    // Parser simples usando Regex para evitar dependências pesadas em script de monitoramento
    const entries = [];
    const entryMatches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g);
    
    for (const match of entryMatches) {
        const content = match[1];
        const id = content.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1];
        const title = content.match(/<title>(.*?)<\/title>/)?.[1];
        const link = content.match(/<link rel="alternate" href="(.*?)"\/>/)?.[1];
        const published = content.match(/<published>(.*?)<\/published>/)?.[1];
        
        if (id && title && link) {
            entries.push({ id, title, link, published });
        }
    }
    return entries;
}

async function main() {
    console.log(`[${new Date().toISOString()}] Verificando novos vídeos...`);

    try {
        // Carregar estado anterior
        let state = { lastVideoId: null, lastChecked: null };
        if (fs.existsSync(STATE_FILE)) {
            state = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
        }

        const xml = await fetchRSS(RSS_URL);
        const videos = parseXML(xml);

        if (videos.length === 0) {
            console.log('Nenhum vídeo encontrado no feed.');
            return;
        }

        const latestVideo = videos[0];

        if (latestVideo.id !== state.lastVideoId) {
            console.log(`NOVO VÍDEO DETECTADO: ${latestVideo.title}`);
            console.log(`URL: ${latestVideo.link}`);
            
            // Aqui o sistema dispararia a automação
            // No contexto do Clawdbot, emitimos um log estruturado que pode ser capturado
            console.log(JSON.stringify({
                type: 'NEW_YOUTUBE_VIDEO',
                data: latestVideo
            }));

            // Atualizar estado
            state.lastVideoId = latestVideo.id;
            state.lastChecked = new Date().toISOString();
            fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
            
            console.log('Estado atualizado.');
        } else {
            console.log('Nenhum vídeo novo desde a última verificação.');
        }

    } catch (error) {
        console.error('Erro ao monitorar YouTube:', error);
        process.exit(1);
    }
}

main();
