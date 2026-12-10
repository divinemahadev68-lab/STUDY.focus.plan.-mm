import React, { useState } from 'react';
import { Folder, Download, Eye, Lock, FileText } from 'lucide-react';
import { PdfDocument } from '../types';

interface PdfLibraryProps {
  pdfs: PdfDocument[];
}

export const PdfLibrary: React.FC<PdfLibraryProps> = ({ pdfs }) => {
  const [selectedPdf, setSelectedPdf] = useState<PdfDocument | null>(null);

  const publicPdfs = pdfs.filter(p => !p.isLocked);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <Folder className="w-3.5 h-3.5 text-amber-400" />
            <span>Document Vault</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">PDF Library & Handbooks</h2>
          <p className="text-slate-300 text-sm mt-1">Access formula handbooks, chemistry reaction sheets, and study guides.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {publicPdfs.map(pdf => (
          <div key={pdf.id} className="bg-slate-900 border border-amber-500/20 hover:border-amber-400/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between gap-6 transition-all">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                  {pdf.subject}
                </span>
                <span className="text-xs text-slate-300 font-medium">{pdf.size} • {pdf.pages} Pages</span>
              </div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" /> {pdf.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">{pdf.contentSnippet}</p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-amber-500/20">
              <button
                onClick={() => setSelectedPdf(pdf)}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 font-bold py-3 rounded-2xl text-sm shadow-lg shadow-amber-500/20 transition-all"
              >
                <Eye className="w-4 h-4" /> Open Reader
              </button>
              <button
                onClick={() => alert(`Downloading "${pdf.title}"...`)}
                className="p-3 bg-slate-950 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 rounded-2xl transition-colors"
                title="Download"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal */}
      {selectedPdf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <div>
                <span className="text-xs text-amber-300 font-semibold">{selectedPdf.subject}</span>
                <h3 className="text-xl font-bold text-white">{selectedPdf.title}</h3>
              </div>
              <button onClick={() => setSelectedPdf(null)} className="text-slate-400 hover:text-amber-400 text-lg">✕</button>
            </div>

            <div className="bg-slate-950 border border-amber-500/20 rounded-2xl p-6 space-y-4 text-slate-200">
              <div className="flex items-center justify-between text-xs text-amber-300 border-b border-amber-500/20 pb-2">
                <span>Page 1 of {selectedPdf.pages}</span>
                <span>Zoom: 100%</span>
              </div>
              <div className="py-12 text-center space-y-3">
                <FileText className="w-16 h-16 text-amber-500/30 mx-auto" />
                <h4 className="font-bold text-white text-lg">{selectedPdf.title}</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">{selectedPdf.contentSnippet}</p>
                <p className="text-xs text-amber-400 italic pt-4">Secure PDF Document Viewer Active</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-amber-500/20">
              <button
                onClick={() => setSelectedPdf(null)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-lg"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
