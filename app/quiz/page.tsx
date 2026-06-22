"use client";

import { useState, useCallback } from "react";
import { questions, categories, difficulties } from "@/data/quiz";
import type { Question } from "@/data/quiz";

type Phase = "config" | "quiz" | "result";

function QuizCard({
  q,
  index,
  total,
  onAnswer,
}: {
  q: Question;
  index: number;
  total: number;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {index + 1} / {total}
        </span>
        <div className="flex gap-2">
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded">{q.category}</span>
          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{q.difficulty}</span>
        </div>
      </div>

      <p className="text-base font-medium text-gray-900 leading-relaxed">{q.question}</p>

      <div className="space-y-2">
        {q.choices.map((c, i) => {
          let cls = "w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ";
          if (selected === null) {
            cls += "border-gray-200 hover:border-blue-300 hover:bg-blue-50";
          } else if (i === q.answer) {
            cls += "border-green-400 bg-green-50 text-green-800 font-medium";
          } else if (i === selected && selected !== q.answer) {
            cls += "border-red-300 bg-red-50 text-red-700";
          } else {
            cls += "border-gray-100 text-gray-400";
          }
          return (
            <button key={i} className={cls} onClick={() => choose(i)}>
              <span className="font-medium mr-2">{["ア", "イ", "ウ", "エ"][i]}.</span>
              {c}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
          <p className="text-sm font-semibold text-gray-700">
            {selected === q.answer ? "✅ 正解！" : "❌ 不正解"}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">{q.explanation}</p>
          <div className="flex flex-wrap gap-1">
            {q.articles.map((a) => (
              <span key={a} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100">
                {a}
              </span>
            ))}
          </div>
          <button
            onClick={() => onAnswer(selected === q.answer)}
            className="mt-2 bg-gray-900 text-white text-sm px-5 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            次の問題へ
          </button>
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>("config");
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [selectedDifficulty, setSelectedDifficulty] = useState("すべて");
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongIds, setWrongIds] = useState<number[]>([]);

  const start = () => {
    let pool = questions;
    if (selectedCategory !== "すべて") pool = pool.filter((q) => q.category === selectedCategory);
    if (selectedDifficulty !== "すべて") pool = pool.filter((q) => q.difficulty === selectedDifficulty);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled);
    setCurrentIndex(0);
    setCorrectCount(0);
    setWrongIds([]);
    setPhase("quiz");
  };

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (!correct) setWrongIds((prev) => [...prev, quizQuestions[currentIndex].id]);
      if (correct) setCorrectCount((n) => n + 1);
      if (currentIndex + 1 >= quizQuestions.length) {
        setPhase("result");
      } else {
        setCurrentIndex((i) => i + 1);
      }
    },
    [currentIndex, quizQuestions]
  );

  if (phase === "config") {
    return (
      <div className="space-y-6 max-w-lg">
        <h1 className="text-xl font-bold text-gray-900">クイズ設定</h1>
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">分野</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option>すべて</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">難易度</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option>すべて</option>
              {difficulties.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <button
            onClick={start}
            className="w-full bg-gray-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-gray-700 transition-colors"
          >
            スタート
          </button>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const total = quizQuestions.length;
    const pct = Math.round((correctCount / total) * 100);
    return (
      <div className="space-y-6 max-w-lg">
        <h1 className="text-xl font-bold text-gray-900">結果</h1>
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">{pct}点</p>
            <p className="text-sm text-gray-400 mt-1">{total}問中 {correctCount}問正解</p>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>

          {wrongIds.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">間違えた問題</p>
              <div className="space-y-1">
                {wrongIds.map((id) => {
                  const q = questions.find((x) => x.id === id)!;
                  return (
                    <div key={id} className="text-xs text-gray-500 bg-gray-50 rounded p-2">
                      [{q.category}] {q.question.slice(0, 40)}…
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={start}
              className="flex-1 bg-gray-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-700 transition-colors"
            >
              もう一度
            </button>
            <button
              onClick={() => setPhase("config")}
              className="flex-1 border border-gray-200 rounded-lg py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              設定に戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-xl font-bold text-gray-900">クイズ</h1>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <QuizCard
          key={currentIndex}
          q={quizQuestions[currentIndex]}
          index={currentIndex}
          total={quizQuestions.length}
          onAnswer={handleAnswer}
        />
      </div>
    </div>
  );
}
