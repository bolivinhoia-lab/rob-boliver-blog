'use client';

import React, { useMemo } from 'react';
import { GeneratedBlog } from '@/lib/seo/types';
import { Copy, Check, ExternalLink, Bookmark, Sparkles, Layout, Save } from 'lucide-react';
import { marked } from 'marked';

interface SEOBlogPreviewProps {
  result: GeneratedBlog;
  onSave?: () => void;
  isSaving?: boolean;
}

const SEOBlogPreview: React.FC<SEOBlogPreviewProps> = ({ result, onSave, isSaving }) => {
  const [copied, setCopied] = React.useState(false);

  // Parse markdown content to safe HTML
  const htmlContent = useMemo(() => {
    return marked.parse(result.content);
  }, [result.content]);

  const handleCopy = () => {
    const fullText = `
${result.title}

${result.content}

---
CTA: ${result.cta}

SEO Metadata:
Meta Description: ${result.metaDescription}
Keywords: ${result.keywords.join(', ')}
    `.trim();
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Editorial Header */}
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500 p-1.5 rounded-lg">
            <Layout className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">Editor Digital</span>
            <span className="text-sm font-semibold">Post Pronto para Publicação</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-slate-700 hover:bg-slate-600 transition-all shadow-lg active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar
              </>
            )}
          </button>
          {onSave && (
            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg active:scale-95 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Salvando...' : 'Salvar Post'}
            </button>
          )}
        </div>
      </div>

      <div className="p-8 md:p-12">
        {/* SEO Briefing Panel */}
        <div className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block mb-2">Google Meta Description</span>
            <p className="text-slate-600 text-sm leading-relaxed italic">&ldquo;{result.metaDescription}&rdquo;</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Palavras-Chave</span>
            <div className="flex flex-wrap gap-1.5">
              {result.keywords.map((kw, i) => (
                <span key={i} className="inline-flex items-center bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* The Blog Article */}
        <article className="max-w-none">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-10 leading-[1.15] tracking-tight">
            {result.title}
          </h1>

          <div
            className="blog-content text-slate-700 text-lg md:text-xl prose prose-slate prose-headings:font-black prose-headings:text-slate-900 prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:mb-6 prose-p:leading-relaxed prose-ul:mb-6 prose-ol:mb-6 prose-li:mb-2 prose-strong:text-slate-900 prose-strong:font-bold max-w-none"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* High Conversion CTA Section */}
          <div className="mt-12 bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-8 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Sparkles className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <div className="w-8 h-[2px] bg-indigo-400"></div>
                Próximo Passo / CTA
              </h3>
              <p className="text-2xl md:text-3xl font-black leading-tight mb-6">
                {result.cta}
              </p>
            </div>
          </div>
        </article>

        {/* Transparency & Grounding */}
        {result.sources && result.sources.length > 0 && (
          <div className="mt-16 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <Bookmark className="w-4 h-4 text-slate-400" />
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Conteúdo Fundamentado (Google Search)
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {result.sources.map((source, i) => (
                <a
                  key={i}
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-white hover:shadow-lg hover:border-indigo-100 transition-all border border-transparent"
                >
                  <span className="text-[11px] font-bold text-slate-500 truncate mr-2">
                    {source.title || "Referência Externa"}
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-300 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SEOBlogPreview;
