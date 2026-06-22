"use client";

import { useState } from "react";
import { articles, chapters } from "@/data/law";
import type { Article } from "@/data/law";

function ArticleCard({ article, onRelatedClick }: { article: Article; onRelatedClick: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div>
          <span className="text-xs text-blue-600 font-medium">{article.number}</span>
          <h3 className="text-sm font-semibold text-gray-900 mt-0.5">{article.title}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {article.tags.map((t) => (
              <span key={t} className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
        </div>
        <span className="text-gray-400 text-lg shrink-0">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-gray-100">
          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed mt-4">
            {article.body}
          </pre>

          {article.related.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 mb-2">関連条文</p>
              <div className="flex flex-wrap gap-2">
                {article.related.map((relId) => {
                  const rel = articles.find((a) => a.id === relId);
                  return (
                    <button
                      key={relId}
                      onClick={() => onRelatedClick(relId)}
                      className="text-xs text-blue-600 border border-blue-200 rounded px-2 py-1 hover:bg-blue-50 transition-colors"
                    >
                      {rel?.number ?? relId}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function LawPage() {
  const [search, setSearch] = useState("");
  const [selectedChapter, setSelectedChapter] = useState<string>("すべて");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const filtered = articles.filter((a) => {
    const matchChapter = selectedChapter === "すべて" || a.chapter === selectedChapter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      a.title.includes(search) ||
      a.number.includes(search) ||
      a.body.includes(search) ||
      a.tags.some((t) => t.includes(search));
    return matchChapter && matchSearch;
  });

  const scrollToArticle = (id: string) => {
    setOpenIds((prev) => new Set([...prev, id]));
    setSelectedChapter("すべて");
    setSearch("");
    setTimeout(() => {
      document.getElementById(`article-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-gray-900">条文ブラウザ</h1>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="条文番号・キーワードで検索..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <select
          value={selectedChapter}
          onChange={(e) => setSelectedChapter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option>すべて</option>
          {chapters.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-gray-400">{filtered.length}件</p>

      <div className="space-y-3">
        {filtered.map((a) => (
          <div key={a.id} id={`article-${a.id}`}>
            <ArticleCard
              article={openIds.has(a.id) ? { ...a } : a}
              onRelatedClick={scrollToArticle}
            />
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-12">該当する条文がありません</p>
        )}
      </div>
    </div>
  );
}
