'use client';

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import styles from '../Admin.module.css';

export default function PostEditor() {
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        category: 'ganhar-dinheiro-com-canva',
        content: '',
        videoUrl: '',
        imageUrl: '',
        status: 'draft'
    });

    const [aiState, setAiState] = useState({
        transcript: '',
        keywords: [] as string[],
        isAnalyzing: false,
        isGenerating: false,
        apiKey: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAnalyze = async () => {
        if (!formData.videoUrl) return alert('Insira um link do YouTube primeiro.');
        if (!aiState.apiKey) return alert('Por favor, insira sua Chave de API do Gemini.');

        setAiState(prev => ({ ...prev, isAnalyzing: true }));

        try {
            // 1. Get Transcript
            const transcriptRes = await fetch('/api/ai/transcript', {
                method: 'POST',
                body: JSON.stringify({ videoUrl: formData.videoUrl })
            });
            const transcriptData = await transcriptRes.json();

            if (!transcriptRes.ok) throw new Error(transcriptData.error || 'Erro ao buscar transcrição');

            // 2. Generate Keywords
            const keywordsRes = await fetch('/api/ai/generate', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'keywords',
                    transcript: transcriptData.transcript,
                    apiKey: aiState.apiKey
                })
            });
            const keywordsData = await keywordsRes.json();

            setAiState(prev => ({
                ...prev,
                transcript: transcriptData.transcript,
                keywords: keywordsData.keywords || [],
                isAnalyzing: false
            }));
        } catch (error) {
            alert('Erro ao analisar vídeo: ' + error);
            setAiState(prev => ({ ...prev, isAnalyzing: false }));
        }
    };

    const handleGenerate = async () => {
        if (!aiState.transcript) return alert('Analise o vídeo primeiro.');
        if (!aiState.apiKey) return alert('Por favor, insira sua Chave de API do Gemini.');

        setAiState(prev => ({ ...prev, isGenerating: true }));

        try {
            const generateRes = await fetch('/api/ai/generate', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'generate',
                    transcript: aiState.transcript,
                    keywords: aiState.keywords,
                    apiKey: aiState.apiKey
                })
            });
            const generateData = await generateRes.json();

            if (!generateRes.ok) throw new Error(generateData.error || 'Erro na geração');

            setFormData(prev => ({
                ...prev,
                content: generateData.content,
            }));

            setAiState(prev => ({ ...prev, isGenerating: false }));
        } catch (error) {
            alert('Erro ao gerar post: ' + error);
            setAiState(prev => ({ ...prev, isGenerating: false }));
        }
    };

    const handleSave = () => {
        alert('Funcionalidade de salvar será conectada ao Supabase!');
        console.log('Dados do post:', formData);
    };

    return (
        <div className={styles.editorContainer}>
            <form className={styles.formGrid}>

                {/* AI SECTION */}
                <div className={styles.aiSection}>
                    <div className={styles.aiHeader}>
                        <Sparkles size={20} className={styles.aiIcon} />
                        <h3>AI Agent (Flash 3.0) & Grounding</h3>
                    </div>

                    <div className={styles.formGroup} style={{ marginBottom: '16px' }}>
                        <label>Gemini API Key <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{ fontSize: '0.8em', color: 'var(--accent)' }}>(Obter Chave)</a></label>
                        <input
                            type="password"
                            className={styles.input}
                            value={aiState.apiKey}
                            onChange={(e) => setAiState(prev => ({ ...prev, apiKey: e.target.value }))}
                            placeholder="Cole sua chave API aqui..."
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>YouTube Video URL</label>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                                type="text"
                                name="videoUrl"
                                className={styles.input}
                                value={formData.videoUrl}
                                onChange={handleChange}
                                placeholder="https://www.youtube.com/watch?v=..."
                            />
                            <button
                                type="button"
                                onClick={handleAnalyze}
                                className="btn btn-primary"
                                disabled={aiState.isAnalyzing}
                            >
                                {aiState.isAnalyzing ? <Loader2 className={styles.spin} /> : 'Analisar'}
                            </button>
                        </div>
                    </div>

                    {aiState.keywords.length > 0 && (
                        <div className={styles.keywordsBox}>
                            <label>Palavras-Chave Sugeridas (Grounded)</label>
                            <div className={styles.tags}>
                                {aiState.keywords.map((k, i) => (
                                    <span key={i} className={styles.tag}>{k}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {aiState.transcript && (
                        <button
                            type="button"
                            onClick={handleGenerate}
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '16px' }}
                            disabled={aiState.isGenerating}
                        >
                            {aiState.isGenerating ? (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Loader2 className={styles.spin} /> Gerando Post Otimizado...
                                </div>
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <Sparkles size={16} /> Gerar Post com IA
                                </div>
                            )}
                        </button>
                    )}
                </div>
                {/* END AI SECTION */}

                <div className={styles.formGroup}>
                    <label>Título do Post</label>
                    <input
                        type="text"
                        name="title"
                        className={styles.input}
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Ex: Como criar carrosséis infinitos"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Slug (URL amigável)</label>
                    <input
                        type="text"
                        name="slug"
                        className={styles.input}
                        value={formData.slug}
                        onChange={handleChange}
                        placeholder="como-criar-carrosseis"
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Categoria</label>
                    <select
                        name="category"
                        className={styles.input}
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="ganhar-dinheiro-com-canva">Ganhar Dinheiro</option>
                        <option value="canva-inteligencia-artificial">Canva com IA</option>
                        <option value="canva-para-negocios">Para Negócios</option>
                        <option value="canva-para-criadores">Para Criadores</option>
                        <option value="problemas-no-canva">Resolver Problemas</option>
                    </select>
                </div>

                <div className={styles.formGroup}>
                    <label>Imagem de Capa (URL)</label>
                    <input
                        type="text"
                        name="imageUrl"
                        className={styles.input}
                        value={formData.imageUrl}
                        onChange={handleChange}
                        placeholder="https://..."
                    />
                </div>

                <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                    <label>Conteúdo do Artigo</label>
                    <textarea
                        name="content"
                        className={styles.textarea}
                        rows={20}
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="O conteúdo gerado pela IA aparecerá aqui..."
                    ></textarea>
                </div>

                <div className={styles.actions}>
                    <button type="button" className="btn btn-secondary">Cancelar</button>
                    <button type="button" onClick={handleSave} className="btn btn-primary">Salvar Post</button>
                </div>
            </form>
        </div>
    );
}
