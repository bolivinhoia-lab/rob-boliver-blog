'use client';

import React, { useState, useCallback } from 'react';
import { generateBlogPost } from '@/lib/seo/geminiService';
import { GenerationState, ContentTone, ContentLength } from '@/lib/seo/types';
import SEOInputForm from '../../components/SEOInputForm';
import SEOBlogPreview from '../../components/SEOBlogPreview';
import { Sparkles, Loader2, AlertCircle, RotateCcw, Zap } from 'lucide-react';

export default function NewPostPage() {
  const [apiKey, setApiKey] = useState('');
  const [url, setUrl] = useState('');
  const [transcript, setTranscript] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [tone, setTone] = useState<ContentTone>('conversion');
  const [length, setLength] = useState<ContentLength>('medium');

  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const handleGenerate = useCallback(async () => {
    if (!apiKey) {
      setState(prev => ({ ...prev, error: 'Por favor, insira sua chave API do Gemini.' }));
      return;
    }

    if (!url && !transcript) {
      setState(prev => ({ ...prev, error: 'Forneça uma URL ou uma transcrição para começar.' }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await generateBlogPost(url, transcript, tone, length, targetKeyword, apiKey);
      setState({ isLoading: false, error: null, result });
    } catch (err: any) {
      setState({ isLoading: false, error: err.message || 'Ocorreu um erro inesperado.', result: null });
    }
  }, [apiKey, url, transcript, tone, length, targetKeyword]);

  // ... imports
  import { createClient } from '@/lib/supabase';
  import { useRouter } from 'next/navigation';

  // ... inside component
  const [videoEmbedUrl, setVideoEmbedUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  // ... 

  const handleSave = async () => {
    if (!state.result) return;
    setIsSaving(true);

    try {
      const supabase = createClient();

      // Generate a simple slug from title if not provided (though we might want to let user edit it)
      const slug = state.result.title
        .toLowerCase()
        .normalize('NFD') // decompose text
        .replace(/[\u0300-\u036f]/g, '') // remove accents
        .replace(/[^a-z0-9]+/g, '-') // replace non-alphanum with hyphens
        .replace(/^-+|-+$/g, ''); // remove leading/trailing hyphens

      const { data, error } = await supabase
        .from('posts')
        .insert([
          {
            title: state.result.title,
            slug: slug,
            content: state.result.content,
            meta_description: state.result.metaDescription,
            keywords: state.result.keywords,
            video_url: videoEmbedUrl || url, // Use specific embed URL or source URL
            status: 'draft',
            category: 'geral', // Default category, maybe add selector later
            created_at: new Date().toISOString(),
          }
        ])
        .select();

      if (error) throw error;

      alert('Post salvo como rascunho com sucesso!');
      router.push('/admin'); // Redirect to dashboard
    } catch (error: any) {
      console.error('Erro ao salvar:', error);
      alert('Erro ao salvar post: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              SEO Content Alchemist
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <span className="text-sm font-medium text-slate-500">Fast extraction. SEO precision. High conversion.</span>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Config Panel */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-6 space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
                  <Sparkles className="text-indigo-600 w-5 h-5" />
                  Alquimista SEO
                </h2>
                <p className="text-slate-500 text-xs">Transforme vídeos e artigos em posts que vendem.</p>
              </div>

              <SEOInputForm
                apiKey={apiKey}
                setApiKey={setApiKey}
                url={url}
                setUrl={setUrl}
                transcript={transcript}
                setTranscript={setTranscript}
                tone={tone}
                setTone={setTone}
                length={length}
                setLength={setLength}
                targetKeyword={targetKeyword}
                setTargetKeyword={setTargetKeyword}
                videoEmbedUrl={videoEmbedUrl}
                setVideoEmbedUrl={setVideoEmbedUrl}
              />

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={handleGenerate}
                  disabled={state.isLoading}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold text-white transition-all transform flex items-center justify-center gap-3 shadow-2xl ${state.isLoading
                    ? 'bg-indigo-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 shadow-indigo-200'
                    }`}
                >
                  {state.isLoading ? (
                    <>
                      <Loader2 className="animate-spin w-5 h-5" />
                      Pesquisando e Criando...
                    </>
                  ) : state.result ? (
                    <>
                      <RotateCcw className="w-5 h-5" />
                      Recriar com Ajustes
                    </>
                  ) : (
                    'Gerar Post Otimizado'
                  )}
                </button>
              </div>

              {state.error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-700 text-xs animate-in fade-in zoom-in duration-300">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <p className="font-medium">{state.error}</p>
                </div>
              )}
            </div>

            <div className="mt-6 px-4">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] text-center">
                Grounding Ativado: Pesquisa Google em Tempo Real
              </p>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-8">
            {state.result ? (
              <SEOBlogPreview result={state.result} onSave={handleSave} isSaving={isSaving} />
            ) : (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 text-center text-slate-400 transition-all hover:border-indigo-200 group">
                <div className="bg-slate-50 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-12 h-12 text-slate-300 group-hover:text-indigo-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Pronto para a Mágica?</h3>
                <p className="max-w-xs text-sm leading-relaxed">
                  Insira um link, escolha sua palavra-chave alvo e deixe que a IA pesquise e escreva o post perfeito para você.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center bg-white">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">IA Conectada ao Google Search</span>
        </div>
        <p className="text-slate-400 text-[10px]">Desenvolvido com Gemini 3 Pro • Otimização de Conversão Instantânea</p>
      </footer>
    </div>
  );
}
