'use client';

import React from 'react';
import { Link, FileText, Target, BarChart, ChevronDown, Search, Key } from 'lucide-react';
import { ContentTone, ContentLength } from '@/lib/seo/types';

interface SEOInputFormProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  url: string;
  setUrl: (url: string) => void;
  transcript: string;
  setTranscript: (text: string) => void;
  tone: ContentTone;
  setTone: (tone: ContentTone) => void;
  length: ContentLength;
  setLength: (len: ContentLength) => void;
  targetKeyword: string;
  setTargetKeyword: (kw: string) => void;
  videoEmbedUrl: string;
  setVideoEmbedUrl: (url: string) => void;
}

const SEOInputForm: React.FC<SEOInputFormProps> = ({
  apiKey,
  setApiKey,
  url,
  setUrl,
  transcript,
  setTranscript,
  tone,
  setTone,
  length,
  setLength,
  targetKeyword,
  setTargetKeyword,
  videoEmbedUrl,
  setVideoEmbedUrl
}) => {
  return (
    <div className="space-y-5">
      {/* API Key Input */}
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
          <Key className="w-4 h-4 text-indigo-500" />
          Chave API do Gemini
        </label>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Insira sua chave API do Gemini..."
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
        />
      </div>

      {/* URL Input */}
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
          <Link className="w-4 h-4 text-indigo-500" />
          Link da Fonte (Análise)
        </label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="YouTube ou Artigo..."
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all"
        />
      </div>

      {/* Video Embed Input */}
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
          <Link className="w-4 h-4 text-green-500" />
          Link do Vídeo para Embed (Final)
        </label>
        <input
          type="url"
          value={videoEmbedUrl}
          onChange={(e) => setVideoEmbedUrl(e.target.value)}
          placeholder="URL do vídeo que aparecerá no post..."
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-sm transition-all"
        />
      </div>

      {/* Target Keyword Input */}
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
          <Search className="w-4 h-4 text-indigo-500" />
          Palavra-Chave Alvo (SEO)
        </label>
        <input
          type="text"
          value={targetKeyword}
          onChange={(e) => setTargetKeyword(e.target.value)}
          placeholder="Ex: como ganhar dinheiro com youtube"
          className="w-full px-4 py-2.5 bg-indigo-50/30 border border-indigo-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium transition-all"
        />
      </div>

      {/* Manual Text Input */}
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-500" />
          Transcrição ou Texto Manual
        </label>
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          rows={3}
          placeholder="Cole o texto aqui (opcional se usar link)..."
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all resize-none"
        />
      </div>

      {/* Configuration Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <Target className="w-3 h-3" />
            Objetivo
          </label>
          <div className="relative">
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as ContentTone)}
              className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer pr-8"
            >
              <option value="conversion">Vender</option>
              <option value="informative">Informar</option>
              <option value="entertaining">Engajar</option>
            </select>
            <ChevronDown className="absolute right-2 top-2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <BarChart className="w-3 h-3" />
            Tamanho
          </label>
          <div className="relative">
            <select
              value={length}
              onChange={(e) => setLength(e.target.value as ContentLength)}
              className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer pr-8"
            >
              <option value="short">Curto</option>
              <option value="medium">Médio</option>
              <option value="long">Longo</option>
            </select>
            <ChevronDown className="absolute right-2 top-2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOInputForm;
